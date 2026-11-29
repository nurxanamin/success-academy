"""Birthday greeting card for members.

A member enters the date of birth and the country at registration. On each birthday the cabinet shows
a greeting card in the language of that country; the card stays until the member closes it, even if
the member signs in only days later. Closing it marks that year's birthday as seen.

Cards are image files public/img/birthday/<lang>.jpg; a missing language falls back
to English, then Russian, and without any picture the cabinet shows a text greeting.
"""
from __future__ import annotations

import re
from datetime import date, datetime, timedelta, timezone
from pathlib import Path

from store import ApiError, connect, transaction

CARD_LANGS = ('ru', 'az', 'en', 'tr', 'uk', 'ka', 'uz', 'kk', 'mn', 'ky')
# country (ISO 3166-1 alpha-2) -> card language; any other country gets the English card
COUNTRY_LANG = {
    'AZ': 'az', 'TR': 'tr', 'UA': 'uk', 'GE': 'ka', 'UZ': 'uz', 'KZ': 'kk', 'MN': 'mn', 'KG': 'ky',
    'RU': 'ru', 'BY': 'ru', 'AM': 'ru', 'MD': 'ru', 'TJ': 'ru', 'TM': 'ru',
}
COUNTRY_RE = re.compile(r'^[A-Z]{2}$')
DATE_RE = re.compile(r'^(\d{4})-(\d{2})-(\d{2})$')
CARD_EXT = ('jpg',)


def card_lang(country: str) -> str:
    return COUNTRY_LANG.get((country or '').upper(), 'en')


def parse_birth_date(value) -> str:
    """'YYYY-MM-DD' of a real past date (age 5..120), else a form error."""
    m = DATE_RE.match(value.strip()) if isinstance(value, str) else None
    if not m:
        raise ApiError(400, 'badForm')
    try:
        d = date(int(m.group(1)), int(m.group(2)), int(m.group(3)))
    except ValueError:
        raise ApiError(400, 'badForm') from None
    today = date.today()
    if not (today.year - 120 <= d.year <= today.year - 5):
        raise ApiError(400, 'badForm')
    return d.isoformat()


def parse_country(value) -> str:
    v = value.strip().upper() if isinstance(value, str) else ''
    if not COUNTRY_RE.match(v):
        raise ApiError(400, 'badForm')
    return v


def last_birthday(birth: str, today: date) -> date | None:
    """The most recent birthday on or before today (29 February counts as 28 February in other years)."""
    m = DATE_RE.match(birth or '')
    if not m:
        return None
    month, day = int(m.group(2)), int(m.group(3))

    def on(year):
        try:
            return date(year, month, day)
        except ValueError:
            return date(year, 2, 28)
    d = on(today.year)
    return d if d <= today else on(today.year - 1)


def client_today(value) -> date:
    """The member's local date (sent by the browser); trusted only within a day of the server's UTC date."""
    utc = datetime.now(timezone.utc).date()
    m = DATE_RE.match(value) if isinstance(value, str) else None
    if m:
        try:
            d = date(int(m.group(1)), int(m.group(2)), int(m.group(3)))
            if abs((d - utc).days) <= 1:
                return d
        except ValueError:
            pass
    return utc


class Birthday:
    def __init__(self, db: Path, public_dir: Path):
        self.db = db
        self.cards = public_dir / 'img' / 'birthday'
        with transaction(db) as conn:
            conn.execute('''CREATE TABLE IF NOT EXISTS partner_birthdays_seen (
              sponsor_id INTEGER NOT NULL, partner_id INTEGER NOT NULL, day TEXT NOT NULL,
              PRIMARY KEY (sponsor_id, partner_id, day))''')

    def card_url(self, lang: str) -> str:
        for code in (lang, 'en', 'ru') + CARD_LANGS:
            for ext in CARD_EXT:
                if (self.cards / f'{code}.{ext}').is_file():
                    return f'/img/birthday/{code}.{ext}'
        return ''

    def status(self, member_id: int | None, data: dict) -> dict:
        """The member's own greeting card, the partners' birthdays for the sponsor, and the country's site language."""
        if not member_id:
            raise ApiError(401, 'restricted')
        today = client_today(data.get('today'))
        conn = connect(self.db)
        try:
            row = conn.execute('SELECT * FROM members WHERE id = ?', (member_id,)).fetchone()
            kids = conn.execute("SELECT * FROM members WHERE sponsor_id = ? AND birth_date <> '' AND status = 'active'",
                                (member_id,)).fetchall()
            seen = {(r['partner_id'], r['day']) for r in conn.execute(
                'SELECT partner_id, day FROM partner_birthdays_seen WHERE sponsor_id = ?', (member_id,))}
        finally:
            conn.close()
        if not row:
            raise ApiError(404, 'notFound')
        out = {'show': False, 'siteLang': card_lang(row['country']) if row['country'] else ''}
        day = last_birthday(row['birth_date'], today)
        # a birthday from before the registration is not congratulated afterwards
        if day and day.isoformat() >= (row['created_at'] or '')[:10] and row['birthday_seen'] != day.isoformat():
            lang = card_lang(row['country'])
            out.update({'show': True, 'day': day.isoformat(), 'lang': lang, 'image': self.card_url(lang),
                        'firstName': row['first_name']})
        partners = []
        for k in kids:
            d = last_birthday(k['birth_date'], today)
            # the reminder waits for the sponsor's next visit, but not longer than a month
            if not d or (today - d).days > 30 or d.isoformat() < (k['created_at'] or '')[:10] or (k['id'], d.isoformat()) in seen:
                continue
            partners.append({'id': k['id'], 'day': d.isoformat(), 'today': d == today,
                             'lastName': k['last_name'], 'firstName': k['first_name'], 'middleName': k['middle_name'],
                             'birthDate': k['birth_date'], 'phone': k['phone'], 'whatsapp': k['whatsapp'],
                             'telegram': k['telegram'], 'email': k['email'], 'instagram': k['instagram'],
                             'tiktok': k['tiktok'], 'facebook': k['facebook'], 'country': k['country'], 'city': k['city']})
        out['partners'] = partners
        return out

    def mark_seen(self, member_id: int | None, data: dict) -> dict:
        """Closes the member's own card ({day}) or a partner's birthday reminder ({day, partner})."""
        if not member_id:
            raise ApiError(401, 'restricted')
        day = data.get('day')
        try:
            d = date.fromisoformat(day) if isinstance(day, str) and DATE_RE.match(day) else None
        except ValueError:
            d = None
        utc = datetime.now(timezone.utc).date()
        if not d or not (utc - timedelta(days=366) <= d <= utc + timedelta(days=1)):
            raise ApiError(400, 'badForm')
        partner = data.get('partner')
        with transaction(self.db) as conn:
            if partner is None:
                conn.execute('UPDATE members SET birthday_seen = ? WHERE id = ?', (day, member_id))
            else:
                if not isinstance(partner, int) or not conn.execute(
                        'SELECT 1 FROM members WHERE id = ? AND sponsor_id = ?', (partner, member_id)).fetchone():
                    raise ApiError(400, 'badForm')
                conn.execute('INSERT OR IGNORE INTO partner_birthdays_seen VALUES (?,?,?)', (member_id, partner, day))
        return {'ok': True}
