// ---- «Онлайн-встречи»: video meetings for up to 4 people inside the cabinet (WebRTC, browser to browser) ----
const MEET_TX={
  ru:{micTimeout:'Браузер не ответил на запрос микрофона. Обновите страницу и, когда браузер спросит, нажмите «Разрешить». Если ссылка открыта внутри WhatsApp, Telegram или Instagram, откройте её в Safari или Chrome.',hostAway:'Организатор вышел из встречи. Если он не вернётся, встреча закроется через {t}.',hostGone:'Организатор вышел из встречи и не вернулся за 5 минут — встреча закрыта. Войти снова можно по ссылке, когда организатор вернётся.',kickBtn:'Удалить из встречи',kickAsk:'Удалить «{n}» из встречи? Человек сможет войти снова по ссылке.',kickedYou:'Организатор удалил вас из встречи.',kickedOk:'Участник удалён из встречи',renameBtn:'Имя',renameTitle:'Имя на этой встрече',renameLead:'Участники увидят вас под этим именем до конца встречи. На следующей встрече снова будет имя из профиля.',renamed:'Имя изменено',langTitle:'Язык интерфейса и материалов',langNote:'Следующий материал откроется на новом языке',micShowOff:'Микрофон выключен на время видео — так звук урока громче. На паузе он включится сам.',volHint:'громкость — кнопками телефона',camsPaused:'камеры на паузе — интернет отдан уроку',rate0:'Стандартный',rate1:'Быстрый',awayTag:'свернул(а) приложение',qLoading:'загружается',qLite:'лёгкое видео',qAudio:'только звук',qAudioNote:'Слабый интернет — идёт только звук',qLiteNote:'Слабый интернет — включено лёгкое видео',qBest:'Лучшее качество',title:'Онлайн-встречи',lead:'Отправьте участникам свою ссылку и общайтесь по видео прямо в кабинете — без Zoom и других программ. Одновременно — до {n} человек.',ph:'Название встречи (необязательно)',create:'Создать встречу',mine:'Мои комнаты',empty:'У вас пока нет комнат. Создайте первую встречу.',enter:'Войти',copy:'Скопировать ссылку',copied:'Ссылка скопирована',end:'Завершить',reopen:'Открыть снова',del:'Удалить',delAsk:'Удалить эту комнату? Ссылка на неё перестанет работать.',endAsk:'Завершить встречу? Все участники выйдут, а ссылка перестанет работать, пока вы не откроете комнату снова.',live:'Сейчас в комнате: {n}',ended:'Завершена',untitled:'Встреча',byLink:'Есть ссылка на встречу? Вставьте её сюда',linkPh:'Ссылка или код встречи',how:'Как это работает',how1:'Скопируйте свою ссылку и отправьте участникам — в WhatsApp, Telegram или как удобно.',how2:'Участники открывают ссылку. Кандидату регистрироваться не нужно — достаточно ввести имя. Одновременно в комнате — до {n} человек.',how3:'Работает в браузере на компьютере и телефоне. Браузер попросит доступ к камере и микрофону — нажмите «Разрешить».',host:'Организатор',joinBtn:'Присоединиться',joinLead:'Перед входом проверьте, что камера и микрофон подключены.',cancel:'Отмена',you:'Вы',mic:'Микрофон',cam:'Камера',screen:'Экран',stopScreen:'Остановить показ',leave:'Выйти',link:'Ссылка',waiting:'Пока в комнате только вы. Отправьте ссылку участникам.',connecting:'Подключение…',reconnecting:'Связь прервалась, подключаемся снова…',noMedia:'Нет доступа к камере и микрофону. Разрешите доступ в настройках браузера — пока вы во встрече без видео и звука.',noCam:'Камера недоступна — вы во встрече только со звуком.',notFound:'Встреча не найдена. Проверьте ссылку.',meetEnded:'Эта встреча завершена.',meetFull:'В комнате уже {n} человека — это максимум.',restricted:'Войдите в свой кабинет, чтобы присоединиться к встрече.',error:'Не удалось подключиться. Попробуйте ещё раз.',noRtc:'Этот браузер не поддерживает видеовстречи. Откройте ссылку в Chrome, Safari, Edge или Firefox.',guestName:'Ваше имя',guestLead:'Вас пригласили на онлайн-встречу Академии успеха. Введите имя и нажмите «Присоединиться».',screenTip:'Чтобы показать видео со звуком, выберите вкладку браузера и включите «Поделиться звуком вкладки».',material:'Материал',pickLead:'Выберите видео — оно откроется у всех участников, а вы управляете показом.',noVideos:'Пока нет загруженных видео уроков.',closeShow:'Закрыть материал',soundOn:'Включить звук',showingBy:'Показывает: {n}',allowMedia:'Разрешить камеру и микрофон',appHint:'Если ссылка открыта внутри Telegram или WhatsApp, откройте её в Safari или Chrome.',noCamTag:'без камеры',noMicTag:'без микрофона',myLink:'Ваша ссылка для встреч',myLinkLead:'Ссылка всегда одна и та же — отправляйте её каждый раз, новую создавать не нужно.',share:'Поделиться',shareText:'Присоединяйтесь к моей онлайн-встрече в Академии успеха:',renew:'Новая ссылка',renewAsk:'Сделать новую ссылку? Старая перестанет работать — отправьте участникам новую.',renewed:'Новая ссылка готова',iosHint:'На iPhone: «Настройки» → «{b}» → включите «Камера» и «Микрофон», затем закройте и снова откройте ссылку.',tapSound:'Нажмите, чтобы слышать участников',noMic:'Микрофон недоступен — вас не слышно, но видно.',bg:'Фон',bgNone:'Без эффекта',bgBlur:'Размыть фон',bgLoading:'Включаем эффект фона…',bgFail:'На этом устройстве эффект фона недоступен.',topic:'Тема встречи',topicPh:'Например: Знакомство с бизнесом',save:'Сохранить',saved:'Тема сохранена',volume:'Громкость видео',organizer:'Организатор',guestTag:'Гость',grant:'Разрешить показ',revoke:'Забрать показ',granted:'Организатор разрешил вам показывать экран и материалы',revoked:'Организатор забрал право показа',canPresent:'Может показывать экран и материалы',manage:'Управление',muteMic:'Выключить микрофон',askMic:'Попросить включить микрофон',camOff:'Выключить камеру',askCam:'Попросить включить камеру',askBoth:'Попросить включить камеру и микрофон',muteAll:'Выключить микрофоны всем',camAll:'Выключить камеры всем',askAll:'Попросить всех включить камеру и микрофон',makeHost:'Сделать организатором',unHost:'Забрать роль организатора',reqMic:'Организатор просит включить микрофон',reqCam:'Организатор просит включить камеру',reqBoth:'Организатор просит включить камеру и микрофон',turnOn:'Включить',notNow:'Не сейчас',mutedBy:'Организатор выключил ваш микрофон',camOffBy:'Организатор выключил вашу камеру',nowHost:'Вам передали роль организатора',notHost:'Роль организатора снята',sent:'Отправлено',partnerTag:'Партнёр',site:'Сайт',stopSite:'Остановить показ сайта',siteOn:'Участники видят сайт. Переходите по разделам — они видят то же, что и вы.',siteTip:'В окне браузера выберите эту вкладку и нажмите «Поделиться».',expand:'Развернуть встречу',tiny:'Свернуть в значок',tinyOpen:'Показать встречу',dragHint:'Перетащите окно пальцем',collapse:'Свернуть встречу',speed:'Скорость',timeLeft:'Осталось',endedYou:'Организатор завершил встречу.'},
  az:{micTimeout:'Brauzer mikrofon sorğusuna cavab vermədi. Səhifəni yeniləyin və brauzer soruşanda «İcazə ver» düyməsini basın. Link WhatsApp, Telegram və ya Instagram daxilində açılıbsa, onu Safari və ya Chrome-da açın.',hostAway:'Təşkilatçı görüşdən çıxdı. Qayıtmasa, görüş {t} sonra bağlanacaq.',hostGone:'Təşkilatçı görüşdən çıxdı və 5 dəqiqə ərzində qayıtmadı — görüş bağlandı. Təşkilatçı qayıdanda keçidlə yenidən daxil ola bilərsiniz.',kickBtn:'Görüşdən çıxar',kickAsk:'«{n}» görüşdən çıxarılsın? O, keçidlə yenidən daxil ola biləcək.',kickedYou:'Təşkilatçı sizi görüşdən çıxardı.',kickedOk:'İştirakçı görüşdən çıxarıldı',renameBtn:'Ad',renameTitle:'Bu görüşdəki adınız',renameLead:'İştirakçılar görüşün sonunadək sizi bu adla görəcək. Növbəti görüşdə yenə profildəki ad olacaq.',renamed:'Ad dəyişdirildi',langTitle:'İnterfeys və materialların dili',langNote:'Növbəti material yeni dildə açılacaq',micShowOff:'Video zamanı mikrofon söndürülüb — dərsin səsi daha ucadır. Fasilədə özü açılacaq.',volHint:'səs — telefonun düymələri ilə',camsPaused:'kameralar fasilədədir — internet dərsə verilib',rate0:'Standart',rate1:'Sürətli',awayTag:'tətbiqi kiçildib',qLoading:'yüklənir',qLite:'yüngül video',qAudio:'yalnız səs',qAudioNote:'Zəif internet — yalnız səs gedir',qLiteNote:'Zəif internet — yüngül video açıldı',qBest:'Yüksək keyfiyyət',title:'Onlayn görüşlər',lead:'İştirakçılara öz linkinizi göndərin və birbaşa kabinetdə videoyla danışın — Zoom və başqa proqramlar olmadan. Eyni anda {n} nəfərə qədər.',ph:'Görüşün adı (məcburi deyil)',create:'Görüş yarat',mine:'Otaqlarım',empty:'Hələ otağınız yoxdur. İlk görüşü yaradın.',enter:'Daxil ol',copy:'Linki kopyala',copied:'Link kopyalandı',end:'Bitir',reopen:'Yenidən aç',del:'Sil',delAsk:'Bu otaq silinsin? Onun linki işləməyəcək.',endAsk:'Görüş bitirilsin? Bütün iştirakçılar çıxacaq, otağı yenidən açana qədər link işləməyəcək.',live:'Hazırda otaqda: {n}',ended:'Bitib',untitled:'Görüş',byLink:'Görüş linkiniz var? Onu bura yapışdırın',linkPh:'Görüşün linki və ya kodu',how:'Necə işləyir',how1:'Öz linkinizi kopyalayın və iştirakçılara göndərin — WhatsApp, Telegram və ya rahat olan yolla.',how2:'İştirakçılar linki açırlar. Namizədin qeydiyyatdan keçməsinə ehtiyac yoxdur — adını yazmaq kifayətdir. Otaqda eyni anda {n} nəfərə qədər.',how3:'Kompüterdə və telefonda brauzerdə işləyir. Brauzer kamera və mikrofona icazə istəyəcək — «İcazə ver» düyməsini basın.',host:'Təşkilatçı',joinBtn:'Qoşul',joinLead:'Daxil olmazdan əvvəl kamera və mikrofonun qoşulu olduğunu yoxlayın.',cancel:'Ləğv et',you:'Siz',mic:'Mikrofon',cam:'Kamera',screen:'Ekran',stopScreen:'Göstərməni dayandır',leave:'Çıx',link:'Link',waiting:'Hələlik otaqda yalnız sizsiniz. Linki iştirakçılara göndərin.',connecting:'Qoşulur…',reconnecting:'Əlaqə kəsildi, yenidən qoşuluruq…',noMedia:'Kamera və mikrofona giriş yoxdur. Brauzer ayarlarında icazə verin — hələlik görüşdə video və səs olmadan iştirak edirsiniz.',noCam:'Kamera əlçatan deyil — görüşdə yalnız səslə iştirak edirsiniz.',notFound:'Görüş tapılmadı. Linki yoxlayın.',meetEnded:'Bu görüş bitib.',meetFull:'Otaqda artıq {n} nəfər var — bu maksimumdur.',restricted:'Görüşə qoşulmaq üçün kabinetinizə daxil olun.',error:'Qoşulmaq alınmadı. Yenidən cəhd edin.',noRtc:'Bu brauzer video görüşləri dəstəkləmir. Linki Chrome, Safari, Edge və ya Firefox-da açın.',guestName:'Adınız',guestLead:'Sizi Uğur Akademiyasının onlayn görüşünə dəvət ediblər. Adınızı yazın və «Qoşul» düyməsini basın.',screenTip:'Videonu səslə göstərmək üçün brauzer vərəqini seçin və «Vərəqin səsini paylaş» seçimini aktiv edin.',material:'Material',pickLead:'Video seçin — o, bütün iştirakçılarda açılacaq, göstərməni isə siz idarə edirsiniz.',noVideos:'Hələ yüklənmiş video dərs yoxdur.',closeShow:'Materialı bağla',soundOn:'Səsi aç',showingBy:'Göstərir: {n}',allowMedia:'Kamera və mikrofona icazə ver',appHint:'Link Telegram və ya WhatsApp daxilində açılıbsa, onu Safari və ya Chrome-da açın.',noCamTag:'kamerasız',noMicTag:'mikrofonsuz',myLink:'Görüşlər üçün linkiniz',myLinkLead:'Link həmişə eynidir — hər dəfə onu göndərin, yenisini yaratmağa ehtiyac yoxdur.',share:'Paylaş',shareText:'Uğur Akademiyasında onlayn görüşümə qoşulun:',renew:'Yeni link',renewAsk:'Yeni link yaradılsın? Köhnəsi işləməyəcək — iştirakçılara yenisini göndərin.',renewed:'Yeni link hazırdır',iosHint:'iPhone-da: «Ayarlar» → «{b}» → «Kamera» və «Mikrofon»u aktiv edin, sonra linki bağlayıb yenidən açın.',tapSound:'İştirakçıları eşitmək üçün toxunun',noMic:'Mikrofon əlçatan deyil — sizi görürlər, amma eşitmirlər.',bg:'Fon',bgNone:'Effektsiz',bgBlur:'Fonu bulanıqlaşdır',bgLoading:'Fon effekti aktiv edilir…',bgFail:'Bu cihazda fon effekti əlçatan deyil.',topic:'Görüşün mövzusu',topicPh:'Məsələn: Biznesə giriş',save:'Yadda saxla',saved:'Mövzu yadda saxlanıldı',volume:'Videonun səsi',organizer:'Təşkilatçı',guestTag:'Qonaq',grant:'Göstərməyə icazə ver',revoke:'İcazəni geri al',granted:'Təşkilatçı sizə ekranı və materialları göstərməyə icazə verdi',revoked:'Təşkilatçı göstərmə icazəsini geri aldı',canPresent:'Ekranı və materialları göstərə bilər',manage:'İdarəetmə',muteMic:'Mikrofonu söndür',askMic:'Mikrofonu açmağı xahiş et',camOff:'Kameranı söndür',askCam:'Kameranı açmağı xahiş et',askBoth:'Kamera və mikrofonu açmağı xahiş et',muteAll:'Hamının mikrofonunu söndür',camAll:'Hamının kamerasını söndür',askAll:'Hamıdan kamera və mikrofonu açmağı xahiş et',makeHost:'Təşkilatçı et',unHost:'Təşkilatçı rolunu geri al',reqMic:'Təşkilatçı mikrofonu açmağı xahiş edir',reqCam:'Təşkilatçı kameranı açmağı xahiş edir',reqBoth:'Təşkilatçı kamera və mikrofonu açmağı xahiş edir',turnOn:'Aç',notNow:'İndi yox',mutedBy:'Təşkilatçı mikrofonunuzu söndürdü',camOffBy:'Təşkilatçı kameranızı söndürdü',nowHost:'Sizə təşkilatçı rolu verildi',notHost:'Təşkilatçı rolu götürüldü',sent:'Göndərildi',partnerTag:'Partnyor',site:'Sayt',stopSite:'Saytın göstərilməsini dayandır',siteOn:'İştirakçılar saytı görür. Bölmələrə keçin — onlar da sizin gördüyünüzü görür.',siteTip:'Brauzer pəncərəsində bu vərəqi seçin və «Paylaş» düyməsini basın.',expand:'Görüşü genişləndir',tiny:'Nişana kiçilt',tinyOpen:'Görüşü göstər',dragHint:'Pəncərəni barmaqla sürüşdürün',collapse:'Görüşü kiçilt',speed:'Sürət',timeLeft:'Qalıb',endedYou:'Təşkilatçı görüşü bitirdi.'},
  en:{micTimeout:'The browser did not answer the microphone request. Reload the page and press «Allow» when the browser asks. If the link is open inside WhatsApp, Telegram or Instagram, open it in Safari or Chrome.',hostAway:'The organizer left the meeting. If they do not come back, the meeting closes in {t}.',hostGone:'The organizer left the meeting and did not come back within 5 minutes — the meeting is closed. You can join again with the link when the organizer is back.',kickBtn:'Remove from the meeting',kickAsk:'Remove «{n}» from the meeting? They can join again with the link.',kickedYou:'The organizer removed you from the meeting.',kickedOk:'Participant removed from the meeting',renameBtn:'Name',renameTitle:'Your name in this meeting',renameLead:'Everyone will see you under this name until the meeting ends. The next meeting starts with your profile name again.',renamed:'Name changed',langTitle:'Language of the interface and materials',langNote:'The next material opens in the new language',micShowOff:'Microphone off while the video plays — the lesson sound is louder. It comes back on pause.',volHint:'volume — phone buttons',camsPaused:'cameras paused to save the connection',rate0:'Standard',rate1:'Fast',awayTag:'app minimized',qLoading:'loading',qLite:'light video',qAudio:'sound only',qAudioNote:'Weak connection — sound only',qLiteNote:'Weak connection — light video on',qBest:'Best quality',title:'Online meetings',lead:'Send your link to the participants and talk by video right inside the cabinet — no Zoom or other apps. Up to {n} people at once.',ph:'Meeting name (optional)',create:'Create a meeting',mine:'My rooms',empty:'You have no rooms yet. Create your first meeting.',enter:'Join',copy:'Copy link',copied:'Link copied',end:'End',reopen:'Open again',del:'Delete',delAsk:'Delete this room? Its link will stop working.',endAsk:'End the meeting? Everyone will leave, and the link will not work until you open the room again.',live:'In the room now: {n}',ended:'Ended',untitled:'Meeting',byLink:'Have a meeting link? Paste it here',linkPh:'Meeting link or code',how:'How it works',how1:'Copy your link and send it to the participants — by WhatsApp, Telegram or any way you like.',how2:'Participants open the link. A candidate does not need to register — just enter a name. Up to {n} people can be in a room at once.',how3:'Works in the browser on a computer and a phone. The browser will ask for camera and microphone access — tap “Allow”.',host:'Host',joinBtn:'Join now',joinLead:'Before joining, check that your camera and microphone are connected.',cancel:'Cancel',you:'You',mic:'Microphone',cam:'Camera',screen:'Screen',stopScreen:'Stop sharing',leave:'Leave',link:'Link',waiting:'Only you are in the room so far. Send the link to the participants.',connecting:'Connecting…',reconnecting:'Connection lost, reconnecting…',noMedia:'No access to the camera and microphone. Allow access in the browser settings — for now you are in the meeting without video and sound.',noCam:'The camera is not available — you are in the meeting with sound only.',notFound:'Meeting not found. Check the link.',meetEnded:'This meeting has ended.',meetFull:'There are already {n} people in the room — that is the maximum.',restricted:'Sign in to your cabinet to join the meeting.',error:'Could not connect. Please try again.',noRtc:'This browser does not support video meetings. Open the link in Chrome, Safari, Edge or Firefox.',guestName:'Your name',guestLead:'You are invited to a Success Academy online meeting. Enter your name and press “Join now”.',screenTip:'To show a video with sound, choose a browser tab and turn on “Share tab audio”.',material:'Material',pickLead:'Choose a video — it opens for every participant, and you control the playback.',noVideos:'No lesson videos have been uploaded yet.',closeShow:'Close material',soundOn:'Turn on sound',showingBy:'Showing: {n}',allowMedia:'Allow camera and microphone',appHint:'If the link opened inside Telegram or WhatsApp, open it in Safari or Chrome.',noCamTag:'no camera',noMicTag:'no microphone',myLink:'Your meeting link',myLinkLead:'The link is always the same — send it every time, no need to create a new one.',share:'Share',shareText:'Join my online meeting at Success Academy:',renew:'New link',renewAsk:'Make a new link? The old one will stop working — send the new one to the participants.',renewed:'The new link is ready',iosHint:'On iPhone: Settings → {b} → turn on Camera and Microphone, then close the link and open it again.',tapSound:'Tap to hear the participants',noMic:'The microphone is not available — they see you but cannot hear you.',bg:'Background',bgNone:'No effect',bgBlur:'Blur background',bgLoading:'Turning on the background effect…',bgFail:'The background effect is not available on this device.',topic:'Meeting topic',topicPh:'For example: Getting to know the business',save:'Save',saved:'Topic saved',volume:'Video volume',organizer:'Organizer',guestTag:'Guest',grant:'Allow presenting',revoke:'Take back',granted:'The organizer allowed you to show the screen and materials',revoked:'The organizer took back the right to present',canPresent:'Can show the screen and materials',manage:'Manage',muteMic:'Mute microphone',askMic:'Ask to unmute',camOff:'Turn camera off',askCam:'Ask to turn camera on',askBoth:'Ask to turn camera and microphone on',muteAll:'Mute everyone',camAll:'Turn everyone’s camera off',askAll:'Ask everyone to turn camera and microphone on',makeHost:'Make organizer',unHost:'Remove organizer role',reqMic:'The organizer asks you to turn on your microphone',reqCam:'The organizer asks you to turn on your camera',reqBoth:'The organizer asks you to turn on your camera and microphone',turnOn:'Turn on',notNow:'Not now',mutedBy:'The organizer muted your microphone',camOffBy:'The organizer turned off your camera',nowHost:'You are now an organizer',notHost:'Your organizer role was removed',sent:'Sent',partnerTag:'Partner',site:'Site',stopSite:'Stop showing the site',siteOn:'Participants see the site. Open any section — they see the same as you.',siteTip:'In the browser window choose this tab and press “Share”.',expand:'Expand meeting',tiny:'Fold into a badge',tinyOpen:'Show meeting',dragHint:'Drag the window with your finger',collapse:'Minimize meeting',speed:'Speed',timeLeft:'Time left',endedYou:'The host has ended the meeting.'},
  tr:{micTimeout:'Tarayıcı mikrofon isteğine yanıt vermedi. Sayfayı yenileyin ve tarayıcı sorduğunda «İzin ver» düğmesine basın. Link WhatsApp, Telegram veya Instagram içinde açıldıysa Safari ya da Chrome ile açın.',hostAway:'Düzenleyen görüşmeden ayrıldı. Dönmezse görüşme {t} sonra kapanacak.',hostGone:'Düzenleyen görüşmeden ayrıldı ve 5 dakika içinde dönmedi — görüşme kapatıldı. Düzenleyen döndüğünde bağlantıyla tekrar katılabilirsiniz.',kickBtn:'Görüşmeden çıkar',kickAsk:'«{n}» görüşmeden çıkarılsın mı? Bağlantıyla tekrar katılabilir.',kickedYou:'Düzenleyen sizi görüşmeden çıkardı.',kickedOk:'Katılımcı görüşmeden çıkarıldı',renameBtn:'İsim',renameTitle:'Bu görüşmedeki adınız',renameLead:'Katılımcılar sizi görüşme bitene kadar bu isimle görecek. Bir sonraki görüşmede yine profildeki isim kullanılır.',renamed:'İsim değiştirildi',langTitle:'Arayüz ve materyal dili',langNote:'Sonraki materyal yeni dilde açılacak',micShowOff:'Video sırasında mikrofon kapalı — ders sesi daha yüksek. Duraklatınca kendiliğinden açılır.',volHint:'ses — telefonun tuşlarıyla',camsPaused:'kameralar duraklatıldı — internet derse ayrıldı',rate0:'Standart',rate1:'Hızlı',awayTag:'uygulamayı küçülttü',qLoading:'yükleniyor',qLite:'hafif video',qAudio:'yalnızca ses',qAudioNote:'Zayıf internet — yalnızca ses',qLiteNote:'Zayıf internet — hafif video açık',qBest:'En iyi kalite',title:'Çevrimiçi görüşmeler',lead:'Bağlantınızı katılımcılara gönderin ve doğrudan kabinette görüntülü konuşun — Zoom veya başka uygulamalar olmadan. Aynı anda {n} kişiye kadar.',ph:'Görüşmenin adı (isteğe bağlı)',create:'Görüşme oluştur',mine:'Odalarım',empty:'Henüz odanız yok. İlk görüşmenizi oluşturun.',enter:'Katıl',copy:'Bağlantıyı kopyala',copied:'Bağlantı kopyalandı',end:'Bitir',reopen:'Yeniden aç',del:'Sil',delAsk:'Bu oda silinsin mi? Bağlantısı artık çalışmayacak.',endAsk:'Görüşme bitirilsin mi? Tüm katılımcılar çıkacak ve odayı yeniden açana kadar bağlantı çalışmayacak.',live:'Şu an odada: {n}',ended:'Bitti',untitled:'Görüşme',byLink:'Görüşme bağlantınız mı var? Buraya yapıştırın',linkPh:'Görüşme bağlantısı veya kodu',how:'Nasıl çalışır',how1:'Bağlantınızı kopyalayın ve katılımcılara gönderin — WhatsApp, Telegram veya size uygun bir yolla.',how2:'Katılımcılar bağlantıyı açar. Adayın kayıt olmasına gerek yok — adını yazması yeterli. Odada aynı anda {n} kişiye kadar.',how3:'Bilgisayarda ve telefonda tarayıcıda çalışır. Tarayıcı kamera ve mikrofon izni isteyecek — «İzin ver»e dokunun.',host:'Düzenleyen',joinBtn:'Katıl',joinLead:'Katılmadan önce kameranın ve mikrofonun bağlı olduğunu kontrol edin.',cancel:'İptal',you:'Siz',mic:'Mikrofon',cam:'Kamera',screen:'Ekran',stopScreen:'Paylaşımı durdur',leave:'Ayrıl',link:'Bağlantı',waiting:'Şimdilik odada yalnızca siz varsınız. Bağlantıyı katılımcılara gönderin.',connecting:'Bağlanıyor…',reconnecting:'Bağlantı koptu, yeniden bağlanılıyor…',noMedia:'Kamera ve mikrofona erişim yok. Tarayıcı ayarlarından izin verin — şimdilik görüşmede görüntü ve ses olmadan bulunuyorsunuz.',noCam:'Kamera kullanılamıyor — görüşmede yalnızca sesle bulunuyorsunuz.',notFound:'Görüşme bulunamadı. Bağlantıyı kontrol edin.',meetEnded:'Bu görüşme sona erdi.',meetFull:'Odada zaten {n} kişi var — bu en fazla sayıdır.',restricted:'Görüşmeye katılmak için kabinetinize giriş yapın.',error:'Bağlanılamadı. Lütfen tekrar deneyin.',noRtc:'Bu tarayıcı görüntülü görüşmeleri desteklemiyor. Bağlantıyı Chrome, Safari, Edge veya Firefox’ta açın.',guestName:'Adınız',guestLead:'Başarı Akademisi’nin çevrimiçi görüşmesine davet edildiniz. Adınızı yazın ve «Katıl»a basın.',screenTip:'Videoyu sesli göstermek için bir tarayıcı sekmesi seçin ve «Sekme sesini paylaş»ı açın.',material:'Materyal',pickLead:'Bir video seçin — tüm katılımcılarda açılır, gösterimi siz yönetirsiniz.',noVideos:'Henüz yüklenmiş ders videosu yok.',closeShow:'Materyali kapat',soundOn:'Sesi aç',showingBy:'Gösteriyor: {n}',allowMedia:'Kamera ve mikrofona izin ver',appHint:'Bağlantı Telegram veya WhatsApp içinde açıldıysa Safari veya Chrome’da açın.',noCamTag:'kamerasız',noMicTag:'mikrofonsuz',myLink:'Görüşme bağlantınız',myLinkLead:'Bağlantı hep aynıdır — her seferinde onu gönderin, yenisini oluşturmanıza gerek yok.',share:'Paylaş',shareText:'Başarı Akademisi’ndeki çevrimiçi görüşmeme katılın:',renew:'Yeni bağlantı',renewAsk:'Yeni bağlantı oluşturulsun mu? Eskisi çalışmayacak — katılımcılara yenisini gönderin.',renewed:'Yeni bağlantı hazır',iosHint:'iPhone’da: Ayarlar → {b} → Kamera ve Mikrofon’u açın, sonra bağlantıyı kapatıp yeniden açın.',tapSound:'Katılımcıları duymak için dokunun',noMic:'Mikrofon kullanılamıyor — sizi görüyorlar ama duymuyorlar.',bg:'Arka plan',bgNone:'Efekt yok',bgBlur:'Arka planı bulanıklaştır',bgLoading:'Arka plan efekti açılıyor…',bgFail:'Bu cihazda arka plan efekti kullanılamıyor.',topic:'Görüşme konusu',topicPh:'Örneğin: İşle tanışma',save:'Kaydet',saved:'Konu kaydedildi',volume:'Video ses düzeyi',organizer:'Düzenleyen',guestTag:'Misafir',grant:'Sunuma izin ver',revoke:'İzni geri al',granted:'Düzenleyen size ekranı ve materyalleri gösterme izni verdi',revoked:'Düzenleyen sunum iznini geri aldı',canPresent:'Ekranı ve materyalleri gösterebilir',manage:'Yönetim',muteMic:'Mikrofonu kapat',askMic:'Mikrofonu açmasını iste',camOff:'Kamerayı kapat',askCam:'Kamerayı açmasını iste',askBoth:'Kamera ve mikrofonu açmasını iste',muteAll:'Herkesin mikrofonunu kapat',camAll:'Herkesin kamerasını kapat',askAll:'Herkesten kamera ve mikrofonu açmasını iste',makeHost:'Düzenleyen yap',unHost:'Düzenleyen rolünü geri al',reqMic:'Düzenleyen mikrofonunuzu açmanızı istiyor',reqCam:'Düzenleyen kameranızı açmanızı istiyor',reqBoth:'Düzenleyen kamera ve mikrofonunuzu açmanızı istiyor',turnOn:'Aç',notNow:'Şimdi değil',mutedBy:'Düzenleyen mikrofonunuzu kapattı',camOffBy:'Düzenleyen kameranızı kapattı',nowHost:'Size düzenleyen rolü verildi',notHost:'Düzenleyen rolünüz kaldırıldı',sent:'Gönderildi',partnerTag:'Partner',site:'Site',stopSite:'Site gösterimini durdur',siteOn:'Katılımcılar siteyi görüyor. Bölümlere geçin — sizin gördüğünüzü görürler.',siteTip:'Tarayıcı penceresinde bu sekmeyi seçin ve «Paylaş»a basın.',expand:'Toplantıyı büyüt',tiny:'Simgeye küçült',tinyOpen:'Toplantıyı göster',dragHint:'Pencereyi parmağınızla sürükleyin',collapse:'Toplantıyı küçült',speed:'Hız',timeLeft:'Kalan',endedYou:'Düzenleyen görüşmeyi bitirdi.'},
  uk:{micTimeout:'Браузер не відповів на запит мікрофона. Оновіть сторінку і, коли браузер запитає, натисніть «Дозволити». Якщо посилання відкрито всередині WhatsApp, Telegram чи Instagram, відкрийте його в Safari або Chrome.',hostAway:'Організатор вийшов із зустрічі. Якщо він не повернеться, зустріч закриється через {t}.',hostGone:'Організатор вийшов із зустрічі й не повернувся протягом 5 хвилин — зустріч закрито. Увійти знову можна за посиланням, коли організатор повернеться.',kickBtn:'Видалити із зустрічі',kickAsk:'Видалити «{n}» із зустрічі? Людина зможе знову увійти за посиланням.',kickedYou:'Організатор видалив вас із зустрічі.',kickedOk:'Учасника видалено із зустрічі',renameBtn:'Ім’я',renameTitle:'Ім’я на цій зустрічі',renameLead:'Учасники бачитимуть вас під цим ім’ям до кінця зустрічі. На наступній зустрічі знову буде ім’я з профілю.',renamed:'Ім’я змінено',langTitle:'Мова інтерфейсу та матеріалів',langNote:'Наступний матеріал відкриється новою мовою',micShowOff:'Мікрофон вимкнено на час відео — так звук уроку гучніший. На паузі він увімкнеться сам.',volHint:'гучність — кнопками телефона',camsPaused:'камери на паузі — інтернет віддано уроку',rate0:'Стандартний',rate1:'Швидкий',awayTag:'згорнув(ла) застосунок',qLoading:'завантажується',qLite:'легке відео',qAudio:'лише звук',qAudioNote:'Слабкий інтернет — лише звук',qLiteNote:'Слабкий інтернет — увімкнено легке відео',qBest:'Найкраща якість',title:'Онлайн-зустрічі',lead:'Надішліть учасникам своє посилання й спілкуйтеся по відео просто в кабінеті — без Zoom та інших програм. Одночасно — до {n} людей.',ph:'Назва зустрічі (необов’язково)',create:'Створити зустріч',mine:'Мої кімнати',empty:'У вас поки немає кімнат. Створіть першу зустріч.',enter:'Увійти',copy:'Скопіювати посилання',copied:'Посилання скопійовано',end:'Завершити',reopen:'Відкрити знову',del:'Видалити',delAsk:'Видалити цю кімнату? Посилання на неї перестане працювати.',endAsk:'Завершити зустріч? Усі учасники вийдуть, а посилання не працюватиме, доки ви не відкриєте кімнату знову.',live:'Зараз у кімнаті: {n}',ended:'Завершена',untitled:'Зустріч',byLink:'Маєте посилання на зустріч? Вставте його сюди',linkPh:'Посилання або код зустрічі',how:'Як це працює',how1:'Скопіюйте своє посилання й надішліть учасникам — у WhatsApp, Telegram або як зручно.',how2:'Учасники відкривають посилання. Кандидату реєструватися не потрібно — достатньо ввести ім’я. Одночасно в кімнаті — до {n} людей.',how3:'Працює в браузері на комп’ютері й телефоні. Браузер попросить доступ до камери й мікрофона — натисніть «Дозволити».',host:'Організатор',joinBtn:'Приєднатися',joinLead:'Перед входом перевірте, що камера й мікрофон підключені.',cancel:'Скасувати',you:'Ви',mic:'Мікрофон',cam:'Камера',screen:'Екран',stopScreen:'Зупинити показ',leave:'Вийти',link:'Посилання',waiting:'Поки в кімнаті тільки ви. Надішліть посилання учасникам.',connecting:'Підключення…',reconnecting:'Зв’язок перервався, підключаємося знову…',noMedia:'Немає доступу до камери й мікрофона. Дозвольте доступ у налаштуваннях браузера — поки ви на зустрічі без відео та звуку.',noCam:'Камера недоступна — ви на зустрічі лише зі звуком.',notFound:'Зустріч не знайдено. Перевірте посилання.',meetEnded:'Ця зустріч завершена.',meetFull:'У кімнаті вже {n} людини — це максимум.',restricted:'Увійдіть у свій кабінет, щоб приєднатися до зустрічі.',error:'Не вдалося підключитися. Спробуйте ще раз.',noRtc:'Цей браузер не підтримує відеозустрічі. Відкрийте посилання в Chrome, Safari, Edge або Firefox.',guestName:'Ваше ім’я',guestLead:'Вас запросили на онлайн-зустріч Академії успіху. Введіть ім’я та натисніть «Приєднатися».',screenTip:'Щоб показати відео зі звуком, виберіть вкладку браузера й увімкніть «Поділитися звуком вкладки».',material:'Матеріал',pickLead:'Виберіть відео — воно відкриється в усіх учасників, а ви керуєте показом.',noVideos:'Поки немає завантажених відеоуроків.',closeShow:'Закрити матеріал',soundOn:'Увімкнути звук',showingBy:'Показує: {n}',allowMedia:'Дозволити камеру й мікрофон',appHint:'Якщо посилання відкрито всередині Telegram або WhatsApp, відкрийте його в Safari чи Chrome.',noCamTag:'без камери',noMicTag:'без мікрофона',myLink:'Ваше посилання для зустрічей',myLinkLead:'Посилання завжди те саме — надсилайте його щоразу, нове створювати не потрібно.',share:'Поділитися',shareText:'Приєднуйтеся до моєї онлайн-зустрічі в Академії успіху:',renew:'Нове посилання',renewAsk:'Створити нове посилання? Старе перестане працювати — надішліть учасникам нове.',renewed:'Нове посилання готове',iosHint:'На iPhone: «Параметри» → «{b}» → увімкніть «Камера» і «Мікрофон», потім закрийте й знову відкрийте посилання.',tapSound:'Натисніть, щоб чути учасників',noMic:'Мікрофон недоступний — вас видно, але не чути.',bg:'Фон',bgNone:'Без ефекту',bgBlur:'Розмити фон',bgLoading:'Вмикаємо ефект фону…',bgFail:'На цьому пристрої ефект фону недоступний.',topic:'Тема зустрічі',topicPh:'Наприклад: Знайомство з бізнесом',save:'Зберегти',saved:'Тему збережено',volume:'Гучність відео',organizer:'Організатор',guestTag:'Гість',grant:'Дозволити показ',revoke:'Забрати показ',granted:'Організатор дозволив вам показувати екран і матеріали',revoked:'Організатор забрав право показу',canPresent:'Може показувати екран і матеріали',manage:'Керування',muteMic:'Вимкнути мікрофон',askMic:'Попросити увімкнути мікрофон',camOff:'Вимкнути камеру',askCam:'Попросити увімкнути камеру',askBoth:'Попросити увімкнути камеру й мікрофон',muteAll:'Вимкнути мікрофони всім',camAll:'Вимкнути камери всім',askAll:'Попросити всіх увімкнути камеру й мікрофон',makeHost:'Зробити організатором',unHost:'Забрати роль організатора',reqMic:'Організатор просить увімкнути мікрофон',reqCam:'Організатор просить увімкнути камеру',reqBoth:'Організатор просить увімкнути камеру й мікрофон',turnOn:'Увімкнути',notNow:'Не зараз',mutedBy:'Організатор вимкнув ваш мікрофон',camOffBy:'Організатор вимкнув вашу камеру',nowHost:'Вам передали роль організатора',notHost:'Роль організатора знято',sent:'Надіслано',partnerTag:'Партнер',site:'Сайт',stopSite:'Зупинити показ сайту',siteOn:'Учасники бачать сайт. Переходьте розділами — вони бачать те саме, що й ви.',siteTip:'У вікні браузера виберіть цю вкладку й натисніть «Поділитися».',expand:'Розгорнути зустріч',tiny:'Згорнути в значок',tinyOpen:'Показати зустріч',dragHint:'Перетягніть вікно пальцем',collapse:'Згорнути зустріч',speed:'Швидкість',timeLeft:'Залишилось',endedYou:'Організатор завершив зустріч.'},
  ka:{micTimeout:'ბრაუზერმა არ უპასუხა მიკროფონის მოთხოვნას. განაახლეთ გვერდი და, როცა ბრაუზერი გკითხავთ, დააჭირეთ «დაშვებას». თუ ბმული გახსნილია WhatsApp-ში, Telegram-ში ან Instagram-ში, გახსენით ის Safari-ში ან Chrome-ში.',hostAway:'ორგანიზატორი გავიდა შეხვედრიდან. თუ არ დაბრუნდება, შეხვედრა დაიხურება {t}-ში.',hostGone:'ორგანიზატორი გავიდა შეხვედრიდან და 5 წუთში არ დაბრუნებულა — შეხვედრა დაიხურა. ორგანიზატორის დაბრუნებისას ბმულით ხელახლა შეგიძლიათ შესვლა.',kickBtn:'შეხვედრიდან წაშლა',kickAsk:'წაიშალოს «{n}» შეხვედრიდან? ბმულით ხელახლა შესვლას შეძლებს.',kickedYou:'ორგანიზატორმა შეხვედრიდან წაგშალათ.',kickedOk:'მონაწილე შეხვედრიდან წაიშალა',renameBtn:'სახელი',renameTitle:'სახელი ამ შეხვედრაზე',renameLead:'მონაწილეები შეხვედრის ბოლომდე ამ სახელით დაგინახავენ. შემდეგ შეხვედრაზე ისევ პროფილის სახელი იქნება.',renamed:'სახელი შეიცვალა',langTitle:'ინტერფეისისა და მასალების ენა',langNote:'შემდეგი მასალა ახალ ენაზე გაიხსნება',micShowOff:'ვიდეოს დროს მიკროფონი გამორთულია — გაკვეთილის ხმა უფრო ხმამაღალია. პაუზაზე თავად ჩაირთვება.',volHint:'ხმა — ტელეფონის ღილაკებით',camsPaused:'კამერები შეჩერებულია — ინტერნეტი გაკვეთილს ეთმობა',rate0:'სტანდარტული',rate1:'სწრაფი',awayTag:'აპი ჩაკეცილია',qLoading:'იტვირთება',qLite:'მსუბუქი ვიდეო',qAudio:'მხოლოდ ხმა',qAudioNote:'სუსტი ინტერნეტი — მხოლოდ ხმა',qLiteNote:'სუსტი ინტერნეტი — ჩართულია მსუბუქი ვიდეო',qBest:'საუკეთესო ხარისხი',title:'ონლაინ შეხვედრები',lead:'გაუგზავნეთ მონაწილეებს თქვენი ბმული და ისაუბრეთ ვიდეოთი პირდაპირ კაბინეტში — Zoom-ისა და სხვა პროგრამების გარეშე. ერთდროულად — {n} ადამიანამდე.',ph:'შეხვედრის სახელი (არასავალდებულო)',create:'შეხვედრის შექმნა',mine:'ჩემი ოთახები',empty:'ჯერ ოთახი არ გაქვთ. შექმენით პირველი შეხვედრა.',enter:'შესვლა',copy:'ბმულის კოპირება',copied:'ბმული დაკოპირდა',end:'დასრულება',reopen:'ხელახლა გახსნა',del:'წაშლა',delAsk:'წაიშალოს ეს ოთახი? მისი ბმული აღარ იმუშავებს.',endAsk:'დასრულდეს შეხვედრა? ყველა მონაწილე გავა, ბმული კი არ იმუშავებს, სანამ ოთახს ხელახლა არ გახსნით.',live:'ახლა ოთახშია: {n}',ended:'დასრულებულია',untitled:'შეხვედრა',byLink:'გაქვთ შეხვედრის ბმული? ჩასვით აქ',linkPh:'შეხვედრის ბმული ან კოდი',how:'როგორ მუშაობს',how1:'დააკოპირეთ თქვენი ბმული და გაუგზავნეთ მონაწილეებს — WhatsApp-ით, Telegram-ით ან როგორც გირჩევნიათ.',how2:'მონაწილეები ხსნიან ბმულს. კანდიდატს რეგისტრაცია არ სჭირდება — საკმარისია სახელის შეყვანა. ოთახში ერთდროულად — {n} ადამიანამდე.',how3:'მუშაობს ბრაუზერში კომპიუტერზე და ტელეფონზე. ბრაუზერი მოითხოვს კამერასა და მიკროფონზე წვდომას — დააჭირეთ «ნების დართვას».',host:'ორგანიზატორი',joinBtn:'შეერთება',joinLead:'შესვლამდე შეამოწმეთ, რომ კამერა და მიკროფონი ჩართულია.',cancel:'გაუქმება',you:'თქვენ',mic:'მიკროფონი',cam:'კამერა',screen:'ეკრანი',stopScreen:'ჩვენების შეწყვეტა',leave:'გასვლა',link:'ბმული',waiting:'ჯერჯერობით ოთახში მხოლოდ თქვენ ხართ. გაუგზავნეთ ბმული მონაწილეებს.',connecting:'დაკავშირება…',reconnecting:'კავშირი გაწყდა, ხელახლა ვუკავშირდებით…',noMedia:'კამერასა და მიკროფონზე წვდომა არ არის. დაუშვით წვდომა ბრაუზერის პარამეტრებში — ჯერჯერობით შეხვედრაში ხართ ვიდეოსა და ხმის გარეშე.',noCam:'კამერა მიუწვდომელია — შეხვედრაში მხოლოდ ხმით ხართ.',notFound:'შეხვედრა ვერ მოიძებნა. შეამოწმეთ ბმული.',meetEnded:'ეს შეხვედრა დასრულებულია.',meetFull:'ოთახში უკვე {n} ადამიანია — ეს მაქსიმუმია.',restricted:'შეხვედრაში შესასვლელად შედით თქვენს კაბინეტში.',error:'დაკავშირება ვერ მოხერხდა. სცადეთ ხელახლა.',noRtc:'ეს ბრაუზერი ვიდეოშეხვედრებს არ უჭერს მხარს. გახსენით ბმული Chrome-ში, Safari-ში, Edge-ში ან Firefox-ში.',guestName:'თქვენი სახელი',guestLead:'თქვენ მოგიწვიეს წარმატების აკადემიის ონლაინ შეხვედრაზე. შეიყვანეთ სახელი და დააჭირეთ «შეერთებას».',screenTip:'ვიდეოს ხმით საჩვენებლად აირჩიეთ ბრაუზერის ჩანართი და ჩართეთ «ჩანართის ხმის გაზიარება».',material:'მასალა',pickLead:'აირჩიეთ ვიდეო — ის ყველა მონაწილესთან გაიხსნება, ჩვენებას კი თქვენ მართავთ.',noVideos:'ჯერ ატვირთული ვიდეოგაკვეთილები არ არის.',closeShow:'მასალის დახურვა',soundOn:'ხმის ჩართვა',showingBy:'აჩვენებს: {n}',allowMedia:'კამერისა და მიკროფონის დაშვება',appHint:'თუ ბმული Telegram-ში ან WhatsApp-ში გაიხსნა, გახსენით Safari-ში ან Chrome-ში.',noCamTag:'კამერის გარეშე',noMicTag:'მიკროფონის გარეშე',myLink:'თქვენი ბმული შეხვედრებისთვის',myLinkLead:'ბმული ყოველთვის ერთი და იგივეა — გაგზავნეთ ყოველ ჯერზე, ახლის შექმნა საჭირო არ არის.',share:'გაზიარება',shareText:'შემოუერთდით ჩემს ონლაინ შეხვედრას წარმატების აკადემიაში:',renew:'ახალი ბმული',renewAsk:'შეიქმნას ახალი ბმული? ძველი აღარ იმუშავებს — მონაწილეებს ახალი გაუგზავნეთ.',renewed:'ახალი ბმული მზადაა',iosHint:'iPhone-ზე: «პარამეტრები» → «{b}» → ჩართეთ «კამერა» და «მიკროფონი», შემდეგ დახურეთ და ხელახლა გახსენით ბმული.',tapSound:'შეეხეთ, რომ მონაწილეები გაიგონოთ',noMic:'მიკროფონი მიუწვდომელია — გხედავენ, მაგრამ ვერ გისმენენ.',bg:'ფონი',bgNone:'ეფექტის გარეშე',bgBlur:'ფონის გაბუნდოვნება',bgLoading:'ფონის ეფექტი ირთვება…',bgFail:'ამ მოწყობილობაზე ფონის ეფექტი მიუწვდომელია.',topic:'შეხვედრის თემა',topicPh:'მაგალითად: ბიზნესის გაცნობა',save:'შენახვა',saved:'თემა შენახულია',volume:'ვიდეოს ხმა',organizer:'ორგანიზატორი',guestTag:'სტუმარი',grant:'ჩვენების ნებართვა',revoke:'ნებართვის გაუქმება',granted:'ორგანიზატორმა ნება დაგრთოთ, აჩვენოთ ეკრანი და მასალები',revoked:'ორგანიზატორმა ჩვენების ნებართვა გააუქმა',canPresent:'შეუძლია ეკრანისა და მასალების ჩვენება',manage:'მართვა',muteMic:'მიკროფონის გამორთვა',askMic:'მიკროფონის ჩართვის თხოვნა',camOff:'კამერის გამორთვა',askCam:'კამერის ჩართვის თხოვნა',askBoth:'კამერისა და მიკროფონის ჩართვის თხოვნა',muteAll:'ყველას მიკროფონის გამორთვა',camAll:'ყველას კამერის გამორთვა',askAll:'ყველას თხოვნა კამერისა და მიკროფონის ჩართვაზე',makeHost:'ორგანიზატორად დანიშვნა',unHost:'ორგანიზატორის როლის მოხსნა',reqMic:'ორგანიზატორი გთხოვთ ჩართოთ მიკროფონი',reqCam:'ორგანიზატორი გთხოვთ ჩართოთ კამერა',reqBoth:'ორგანიზატორი გთხოვთ ჩართოთ კამერა და მიკროფონი',turnOn:'ჩართვა',notNow:'ახლა არა',mutedBy:'ორგანიზატორმა გამორთო თქვენი მიკროფონი',camOffBy:'ორგანიზატორმა გამორთო თქვენი კამერა',nowHost:'თქვენ გადმოგეცათ ორგანიზატორის როლი',notHost:'ორგანიზატორის როლი მოგეხსნათ',sent:'გაიგზავნა',partnerTag:'პარტნიორი',site:'საიტი',stopSite:'საიტის ჩვენების შეწყვეტა',siteOn:'მონაწილეები ხედავენ საიტს. გადადით განყოფილებებში — ისინი იგივეს ხედავენ, რასაც თქვენ.',siteTip:'ბრაუზერის ფანჯარაში აირჩიეთ ეს ჩანართი და დააჭირეთ «გაზიარებას».',expand:'შეხვედრის გაშლა',tiny:'ნიშნად ჩაკეცვა',tinyOpen:'შეხვედრის ჩვენება',dragHint:'გადაიტანეთ ფანჯარა თითით',collapse:'შეხვედრის ჩაკეცვა',speed:'სიჩქარე',timeLeft:'დარჩა',endedYou:'ორგანიზატორმა შეხვედრა დაასრულა.'},
  uz:{micTimeout:'Brauzer mikrofon so‘roviga javob bermadi. Sahifani yangilang va brauzer so‘raganda «Ruxsat berish»ni bosing. Agar havola WhatsApp, Telegram yoki Instagram ichida ochilgan bo‘lsa, uni Safari yoki Chrome orqali oching.',hostAway:'Tashkilotchi uchrashuvdan chiqdi. Qaytmasa, uchrashuv {t} dan keyin yopiladi.',hostGone:'Tashkilotchi uchrashuvdan chiqdi va 5 daqiqa ichida qaytmadi — uchrashuv yopildi. Tashkilotchi qaytganda havola orqali yana kirishingiz mumkin.',kickBtn:'Uchrashuvdan chiqarish',kickAsk:'«{n}» uchrashuvdan chiqarilsinmi? U havola orqali yana kira oladi.',kickedYou:'Tashkilotchi sizni uchrashuvdan chiqardi.',kickedOk:'Ishtirokchi uchrashuvdan chiqarildi',renameBtn:'Ism',renameTitle:'Bu uchrashuvdagi ismingiz',renameLead:'Ishtirokchilar sizni uchrashuv oxirigacha shu ism bilan koʻradi. Keyingi uchrashuvda yana profildagi ism boʻladi.',renamed:'Ism oʻzgartirildi',langTitle:'Interfeys va materiallar tili',langNote:'Keyingi material yangi tilda ochiladi',micShowOff:'Video vaqtida mikrofon oʻchirilgan — dars ovozi balandroq. Pauzada oʻzi yoqiladi.',volHint:'ovoz — telefon tugmalari bilan',camsPaused:'kameralar pauzada — internet darsga berildi',rate0:'Standart',rate1:'Tez',awayTag:'ilovani yigʻdi',qLoading:'yuklanmoqda',qLite:'yengil video',qAudio:'faqat ovoz',qAudioNote:'Internet sust — faqat ovoz',qLiteNote:'Internet sust — yengil video yoqildi',qBest:'Eng yaxshi sifat',title:'Onlayn uchrashuvlar',lead:'Ishtirokchilarga oʻz havolangizni yuboring va toʻgʻridan-toʻgʻri kabinetda video orqali suhbatlashing — Zoom va boshqa dasturlarsiz. Bir vaqtda {n} kishigacha.',ph:'Uchrashuv nomi (ixtiyoriy)',create:'Uchrashuv yaratish',mine:'Mening xonalarim',empty:'Hozircha xonangiz yoʻq. Birinchi uchrashuvni yarating.',enter:'Kirish',copy:'Havolani nusxalash',copied:'Havola nusxalandi',end:'Yakunlash',reopen:'Qayta ochish',del:'Oʻchirish',delAsk:'Bu xona oʻchirilsinmi? Uning havolasi ishlamay qoladi.',endAsk:'Uchrashuv yakunlansinmi? Barcha ishtirokchilar chiqadi, xonani qayta ochmaguningizcha havola ishlamaydi.',live:'Hozir xonada: {n}',ended:'Yakunlangan',untitled:'Uchrashuv',byLink:'Uchrashuv havolasi bormi? Uni shu yerga qoʻying',linkPh:'Uchrashuv havolasi yoki kodi',how:'Qanday ishlaydi',how1:'Oʻz havolangizni nusxalang va ishtirokchilarga yuboring — WhatsApp, Telegram yoki qulay usulda.',how2:'Ishtirokchilar havolani ochadi. Nomzodga roʻyxatdan oʻtish shart emas — ism kiritish kifoya. Xonada bir vaqtda {n} kishigacha.',how3:'Kompyuter va telefonda brauzerda ishlaydi. Brauzer kamera va mikrofonga ruxsat soʻraydi — «Ruxsat berish»ni bosing.',host:'Tashkilotchi',joinBtn:'Qoʻshilish',joinLead:'Kirishdan oldin kamera va mikrofon ulanganini tekshiring.',cancel:'Bekor qilish',you:'Siz',mic:'Mikrofon',cam:'Kamera',screen:'Ekran',stopScreen:'Koʻrsatishni toʻxtatish',leave:'Chiqish',link:'Havola',waiting:'Hozircha xonada faqat sizsiz. Havolani ishtirokchilarga yuboring.',connecting:'Ulanmoqda…',reconnecting:'Aloqa uzildi, qayta ulanmoqdamiz…',noMedia:'Kamera va mikrofonga ruxsat yoʻq. Brauzer sozlamalarida ruxsat bering — hozircha uchrashuvda video va ovozsiz qatnashyapsiz.',noCam:'Kamera mavjud emas — uchrashuvda faqat ovoz bilan qatnashyapsiz.',notFound:'Uchrashuv topilmadi. Havolani tekshiring.',meetEnded:'Bu uchrashuv yakunlangan.',meetFull:'Xonada allaqachon {n} kishi bor — bu maksimum.',restricted:'Uchrashuvga qoʻshilish uchun kabinetingizga kiring.',error:'Ulanib boʻlmadi. Qaytadan urinib koʻring.',noRtc:'Bu brauzer video uchrashuvlarni qoʻllab-quvvatlamaydi. Havolani Chrome, Safari, Edge yoki Firefox’da oching.',guestName:'Ismingiz',guestLead:'Sizni Muvaffaqiyat akademiyasining onlayn uchrashuviga taklif qilishdi. Ismingizni kiriting va «Qoʻshilish»ni bosing.',screenTip:'Videoni ovozi bilan koʻrsatish uchun brauzer varagʻini tanlang va «Varaq ovozini ulashish»ni yoqing.',material:'Material',pickLead:'Video tanlang — u barcha ishtirokchilarda ochiladi, koʻrsatishni esa siz boshqarasiz.',noVideos:'Hozircha yuklangan video darslar yoʻq.',closeShow:'Materialni yopish',soundOn:'Ovozni yoqish',showingBy:'Koʻrsatmoqda: {n}',allowMedia:'Kamera va mikrofonga ruxsat berish',appHint:'Agar havola Telegram yoki WhatsApp ichida ochilgan boʻlsa, uni Safari yoki Chrome’da oching.',noCamTag:'kamerasiz',noMicTag:'mikrofonsiz',myLink:'Uchrashuvlar uchun havolangiz',myLinkLead:'Havola doim bir xil — uni har safar yuboring, yangisini yaratish shart emas.',share:'Ulashish',shareText:'Muvaffaqiyat akademiyasidagi onlayn uchrashuvimga qoʻshiling:',renew:'Yangi havola',renewAsk:'Yangi havola yaratilsinmi? Eskisi ishlamay qoladi — ishtirokchilarga yangisini yuboring.',renewed:'Yangi havola tayyor',iosHint:'iPhone’da: «Sozlamalar» → «{b}» → «Kamera» va «Mikrofon»ni yoqing, soʻng havolani yopib, qayta oching.',tapSound:'Ishtirokchilarni eshitish uchun bosing',noMic:'Mikrofon mavjud emas — sizni koʻrishadi, lekin eshitishmaydi.',bg:'Fon',bgNone:'Effektsiz',bgBlur:'Fonni xiralashtirish',bgLoading:'Fon effekti yoqilmoqda…',bgFail:'Bu qurilmada fon effekti mavjud emas.',topic:'Uchrashuv mavzusi',topicPh:'Masalan: Biznes bilan tanishuv',save:'Saqlash',saved:'Mavzu saqlandi',volume:'Video ovozi',organizer:'Tashkilotchi',guestTag:'Mehmon',grant:'Koʻrsatishga ruxsat',revoke:'Ruxsatni olish',granted:'Tashkilotchi sizga ekran va materiallarni koʻrsatishga ruxsat berdi',revoked:'Tashkilotchi koʻrsatish ruxsatini oldi',canPresent:'Ekran va materiallarni koʻrsata oladi',manage:'Boshqaruv',muteMic:'Mikrofonni oʻchirish',askMic:'Mikrofonni yoqishni soʻrash',camOff:'Kamerani oʻchirish',askCam:'Kamerani yoqishni soʻrash',askBoth:'Kamera va mikrofonni yoqishni soʻrash',muteAll:'Hammaning mikrofonini oʻchirish',camAll:'Hammaning kamerasini oʻchirish',askAll:'Hammadan kamera va mikrofonni yoqishni soʻrash',makeHost:'Tashkilotchi qilish',unHost:'Tashkilotchi rolini olish',reqMic:'Tashkilotchi mikrofonni yoqishingizni soʻramoqda',reqCam:'Tashkilotchi kamerani yoqishingizni soʻramoqda',reqBoth:'Tashkilotchi kamera va mikrofonni yoqishingizni soʻramoqda',turnOn:'Yoqish',notNow:'Hozir emas',mutedBy:'Tashkilotchi mikrofoningizni oʻchirdi',camOffBy:'Tashkilotchi kamerangizni oʻchirdi',nowHost:'Sizga tashkilotchi roli berildi',notHost:'Tashkilotchi roli olindi',sent:'Yuborildi',partnerTag:'Hamkor',site:'Sayt',stopSite:'Saytni koʻrsatishni toʻxtatish',siteOn:'Ishtirokchilar saytni koʻrmoqda. Boʻlimlarga oʻting — ular siz koʻrgan narsani koʻradi.',siteTip:'Brauzer oynasida shu varaqni tanlang va «Ulashish» tugmasini bosing.',expand:'Uchrashuvni kattalashtirish',tiny:'Belgiga kichraytirish',tinyOpen:'Uchrashuvni ko‘rsatish',dragHint:'Oynani barmoq bilan suring',collapse:'Uchrashuvni kichraytirish',speed:'Tezlik',timeLeft:'Qoldi',endedYou:'Tashkilotchi uchrashuvni yakunladi.'},
  kk:{micTimeout:'Браузер микрофон сұрауына жауап бермеді. Бетті жаңартып, браузер сұрағанда «Рұқсат ету» түймесін басыңыз. Сілтеме WhatsApp, Telegram немесе Instagram ішінде ашылса, оны Safari немесе Chrome арқылы ашыңыз.',hostAway:'Ұйымдастырушы кездесуден шықты. Оралмаса, кездесу {t} кейін жабылады.',hostGone:'Ұйымдастырушы кездесуден шығып, 5 минут ішінде оралмады — кездесу жабылды. Ұйымдастырушы оралғанда сілтеме арқылы қайта кіре аласыз.',kickBtn:'Кездесуден шығару',kickAsk:'«{n}» кездесуден шығарылсын ба? Ол сілтеме арқылы қайта кіре алады.',kickedYou:'Ұйымдастырушы сізді кездесуден шығарды.',kickedOk:'Қатысушы кездесуден шығарылды',renameBtn:'Есім',renameTitle:'Осы кездесудегі есіміңіз',renameLead:'Қатысушылар сізді кездесу соңына дейін осы есіммен көреді. Келесі кездесуде қайтадан профильдегі есім болады.',renamed:'Есім өзгертілді',langTitle:'Интерфейс пен материалдар тілі',langNote:'Келесі материал жаңа тілде ашылады',micShowOff:'Бейне кезінде микрофон өшірулі — сабақ дыбысы қаттырақ. Кідірісте өзі қосылады.',volHint:'дыбыс — телефон түймелерімен',camsPaused:'камералар кідіртілді — интернет сабаққа берілді',rate0:'Стандартты',rate1:'Жылдам',awayTag:'қолданбаны жиды',qLoading:'жүктелуде',qLite:'жеңіл бейне',qAudio:'тек дыбыс',qAudioNote:'Интернет әлсіз — тек дыбыс',qLiteNote:'Интернет әлсіз — жеңіл бейне қосылды',qBest:'Ең жақсы сапа',title:'Онлайн кездесулер',lead:'Қатысушыларға өз сілтемеңізді жіберіп, тікелей кабинетте бейне арқылы сөйлесіңіз — Zoom мен басқа бағдарламаларсыз. Бір мезгілде — {n} адамға дейін.',ph:'Кездесу атауы (міндетті емес)',create:'Кездесу жасау',mine:'Менің бөлмелерім',empty:'Әзірге бөлмеңіз жоқ. Алғашқы кездесуді жасаңыз.',enter:'Кіру',copy:'Сілтемені көшіру',copied:'Сілтеме көшірілді',end:'Аяқтау',reopen:'Қайта ашу',del:'Жою',delAsk:'Бұл бөлме жойылсын ба? Оның сілтемесі жұмыс істемей қалады.',endAsk:'Кездесу аяқталсын ба? Барлық қатысушылар шығады, бөлмені қайта ашқанша сілтеме жұмыс істемейді.',live:'Қазір бөлмеде: {n}',ended:'Аяқталды',untitled:'Кездесу',byLink:'Кездесу сілтемесі бар ма? Оны осында қойыңыз',linkPh:'Кездесу сілтемесі немесе коды',how:'Қалай жұмыс істейді',how1:'Өз сілтемеңізді көшіріп, қатысушыларға жіберіңіз — WhatsApp, Telegram немесе ыңғайлы жолмен.',how2:'Қатысушылар сілтемені ашады. Үміткерге тіркелу қажет емес — атын енгізу жеткілікті. Бөлмеде бір мезгілде — {n} адамға дейін.',how3:'Компьютер мен телефонда браузерде жұмыс істейді. Браузер камера мен микрофонға рұқсат сұрайды — «Рұқсат ету» түймесін басыңыз.',host:'Ұйымдастырушы',joinBtn:'Қосылу',joinLead:'Кірер алдында камера мен микрофонның қосулы екенін тексеріңіз.',cancel:'Болдырмау',you:'Сіз',mic:'Микрофон',cam:'Камера',screen:'Экран',stopScreen:'Көрсетуді тоқтату',leave:'Шығу',link:'Сілтеме',waiting:'Әзірге бөлмеде тек сіз барсыз. Сілтемені қатысушыларға жіберіңіз.',connecting:'Қосылуда…',reconnecting:'Байланыс үзілді, қайта қосылудамыз…',noMedia:'Камера мен микрофонға рұқсат жоқ. Браузер баптауларында рұқсат беріңіз — әзірге кездесуде бейне мен дыбыссыз отырсыз.',noCam:'Камера қолжетімсіз — кездесуде тек дыбыспен отырсыз.',notFound:'Кездесу табылмады. Сілтемені тексеріңіз.',meetEnded:'Бұл кездесу аяқталды.',meetFull:'Бөлмеде қазірдің өзінде {n} адам бар — бұл ең көп саны.',restricted:'Кездесуге қосылу үшін кабинетіңізге кіріңіз.',error:'Қосылу мүмкін болмады. Қайталап көріңіз.',noRtc:'Бұл браузер бейнекездесулерді қолдамайды. Сілтемені Chrome, Safari, Edge немесе Firefox-та ашыңыз.',guestName:'Атыңыз',guestLead:'Сізді Табыс академиясының онлайн кездесуіне шақырды. Атыңызды енгізіп, «Қосылу» түймесін басыңыз.',screenTip:'Бейнені дыбысымен көрсету үшін браузер қойындысын таңдап, «Қойынды дыбысын бөлісу» опциясын қосыңыз.',material:'Материал',pickLead:'Бейнені таңдаңыз — ол барлық қатысушыда ашылады, ал көрсетуді сіз басқарасыз.',noVideos:'Әзірге жүктелген бейнесабақтар жоқ.',closeShow:'Материалды жабу',soundOn:'Дыбысты қосу',showingBy:'Көрсетуде: {n}',allowMedia:'Камера мен микрофонға рұқсат беру',appHint:'Сілтеме Telegram немесе WhatsApp ішінде ашылса, оны Safari не Chrome-да ашыңыз.',noCamTag:'камерасыз',noMicTag:'микрофонсыз',myLink:'Кездесулерге арналған сілтемеңіз',myLinkLead:'Сілтеме әрқашан бірдей — оны әр жолы жіберіңіз, жаңасын жасаудың қажеті жоқ.',share:'Бөлісу',shareText:'Табыс академиясындағы онлайн кездесуіме қосылыңыз:',renew:'Жаңа сілтеме',renewAsk:'Жаңа сілтеме жасалсын ба? Ескісі жұмыс істемей қалады — қатысушыларға жаңасын жіберіңіз.',renewed:'Жаңа сілтеме дайын',iosHint:'iPhone-да: «Параметрлер» → «{b}» → «Камера» мен «Микрофонды» қосыңыз, содан кейін сілтемені жауып, қайта ашыңыз.',tapSound:'Қатысушыларды есту үшін басыңыз',noMic:'Микрофон қолжетімсіз — сізді көреді, бірақ естімейді.',bg:'Фон',bgNone:'Әсерсіз',bgBlur:'Фонды бұлдырату',bgLoading:'Фон әсері қосылуда…',bgFail:'Бұл құрылғыда фон әсері қолжетімсіз.',topic:'Кездесу тақырыбы',topicPh:'Мысалы: Бизнеспен танысу',save:'Сақтау',saved:'Тақырып сақталды',volume:'Бейне дыбысы',organizer:'Ұйымдастырушы',guestTag:'Қонақ',grant:'Көрсетуге рұқсат беру',revoke:'Рұқсатты алу',granted:'Ұйымдастырушы сізге экран мен материалдарды көрсетуге рұқсат берді',revoked:'Ұйымдастырушы көрсету рұқсатын алып тастады',canPresent:'Экран мен материалдарды көрсете алады',manage:'Басқару',muteMic:'Микрофонды өшіру',askMic:'Микрофонды қосуды сұрау',camOff:'Камераны өшіру',askCam:'Камераны қосуды сұрау',askBoth:'Камера мен микрофонды қосуды сұрау',muteAll:'Барлығының микрофонын өшіру',camAll:'Барлығының камерасын өшіру',askAll:'Барлығынан камера мен микрофонды қосуды сұрау',makeHost:'Ұйымдастырушы ету',unHost:'Ұйымдастырушы рөлін алу',reqMic:'Ұйымдастырушы микрофонды қосуыңызды сұрайды',reqCam:'Ұйымдастырушы камераны қосуыңызды сұрайды',reqBoth:'Ұйымдастырушы камера мен микрофонды қосуыңызды сұрайды',turnOn:'Қосу',notNow:'Қазір емес',mutedBy:'Ұйымдастырушы микрофоныңызды өшірді',camOffBy:'Ұйымдастырушы камераңызды өшірді',nowHost:'Сізге ұйымдастырушы рөлі берілді',notHost:'Ұйымдастырушы рөлі алынды',sent:'Жіберілді',partnerTag:'Серіктес',site:'Сайт',stopSite:'Сайтты көрсетуді тоқтату',siteOn:'Қатысушылар сайтты көріп отыр. Бөлімдерге өтіңіз — олар сіз көргенді көреді.',siteTip:'Браузер терезесінде осы қойындыны таңдап, «Бөлісу» түймесін басыңыз.',expand:'Кездесуді үлкейту',tiny:'Белгішеге жию',tinyOpen:'Кездесуді көрсету',dragHint:'Терезені саусақпен жылжытыңыз',collapse:'Кездесуді кішірейту',speed:'Жылдамдық',timeLeft:'Қалды',endedYou:'Ұйымдастырушы кездесуді аяқтады.'},
  mn:{micTimeout:'Хөтөч микрофоны хүсэлтэд хариу өгсөнгүй. Хуудсаа шинэчилж, хөтөч асуухад «Зөвшөөрөх» дээр дарна уу. Холбоос WhatsApp, Telegram эсвэл Instagram дотор нээгдсэн бол Safari эсвэл Chrome-оор нээнэ үү.',hostAway:'Зохион байгуулагч уулзалтаас гарлаа. Буцаж ирэхгүй бол уулзалт {t}-ын дараа хаагдана.',hostGone:'Зохион байгуулагч уулзалтаас гараад 5 минутын дотор буцаж ирээгүй тул уулзалт хаагдлаа. Зохион байгуулагч буцаж ирэхэд холбоосоор дахин нэвтэрч болно.',kickBtn:'Уулзалтаас хасах',kickAsk:'«{n}»-г уулзалтаас хасах уу? Холбоосоор дахин нэвтэрч болно.',kickedYou:'Зохион байгуулагч таныг уулзалтаас хаслаа.',kickedOk:'Оролцогчийг уулзалтаас хаслаа',renameBtn:'Нэр',renameTitle:'Энэ уулзалт дахь нэр',renameLead:'Оролцогчид таныг уулзалт дуустал энэ нэрээр харна. Дараагийн уулзалтад дахин профайлын нэр гарна.',renamed:'Нэр солигдлоо',langTitle:'Интерфейс ба материалын хэл',langNote:'Дараагийн материал шинэ хэлээр нээгдэнэ',micShowOff:'Видео явах үед микрофон унтарсан — хичээлийн дуу илүү чанга. Түр зогсооход өөрөө асна.',volHint:'дуу — утасны товчоор',camsPaused:'камерууд түр зогссон — интернетийг хичээлд өглөө',rate0:'Энгийн',rate1:'Хурдан',awayTag:'аппыг нуусан',qLoading:'ачаалж байна',qLite:'хөнгөн видео',qAudio:'зөвхөн дуу',qAudioNote:'Интернет сул — зөвхөн дуу',qLiteNote:'Интернет сул — хөнгөн видео асаалаа',qBest:'Шилдэг чанар',title:'Онлайн уулзалт',lead:'Оролцогчдод өөрийн холбоосоо илгээгээд шууд кабинет дотор видеогоор ярилцаарай — Zoom болон бусад программгүйгээр. Нэг дор {n} хүртэлх хүн.',ph:'Уулзалтын нэр (заавал биш)',create:'Уулзалт үүсгэх',mine:'Миний өрөөнүүд',empty:'Танд одоогоор өрөө алга. Эхний уулзалтаа үүсгээрэй.',enter:'Нэвтрэх',copy:'Холбоос хуулах',copied:'Холбоос хуулагдлаа',end:'Дуусгах',reopen:'Дахин нээх',del:'Устгах',delAsk:'Энэ өрөөг устгах уу? Түүний холбоос ажиллахаа болино.',endAsk:'Уулзалтыг дуусгах уу? Бүх оролцогч гарах бөгөөд өрөөг дахин нээх хүртэл холбоос ажиллахгүй.',live:'Одоо өрөөнд: {n}',ended:'Дууссан',untitled:'Уулзалт',byLink:'Уулзалтын холбоос байна уу? Энд буулгана уу',linkPh:'Уулзалтын холбоос эсвэл код',how:'Хэрхэн ажилладаг вэ',how1:'Өөрийн холбоосоо хуулж оролцогчдод илгээнэ — WhatsApp, Telegram эсвэл тохиромжтой аргаар.',how2:'Оролцогчид холбоосыг нээнэ. Нэр дэвшигч бүртгүүлэх шаардлагагүй — нэрээ оруулахад хангалттай. Өрөөнд нэг дор {n} хүртэлх хүн.',how3:'Компьютер болон утасны хөтөч дээр ажиллана. Хөтөч камер, микрофоны зөвшөөрөл асууна — «Зөвшөөрөх»-ийг дарна уу.',host:'Зохион байгуулагч',joinBtn:'Нэгдэх',joinLead:'Нэвтрэхээсээ өмнө камер, микрофон холбогдсон эсэхийг шалгана уу.',cancel:'Болих',you:'Та',mic:'Микрофон',cam:'Камер',screen:'Дэлгэц',stopScreen:'Хуваалцахыг зогсоох',leave:'Гарах',link:'Холбоос',waiting:'Одоогоор өрөөнд зөвхөн та байна. Холбоосыг оролцогчдод илгээнэ үү.',connecting:'Холбогдож байна…',reconnecting:'Холболт тасарлаа, дахин холбогдож байна…',noMedia:'Камер, микрофонд хандах эрх алга. Хөтчийн тохиргоонд зөвшөөрнө үү — одоогоор та уулзалтад дүрс, дуугүй оролцож байна.',noCam:'Камер ашиглах боломжгүй — та уулзалтад зөвхөн дуугаар оролцож байна.',notFound:'Уулзалт олдсонгүй. Холбоосоо шалгана уу.',meetEnded:'Энэ уулзалт дууссан.',meetFull:'Өрөөнд аль хэдийн {n} хүн байна — энэ дээд хязгаар.',restricted:'Уулзалтад нэгдэхийн тулд кабинетдаа нэвтэрнэ үү.',error:'Холбогдож чадсангүй. Дахин оролдоно уу.',noRtc:'Энэ хөтөч видео уулзалтыг дэмждэггүй. Холбоосыг Chrome, Safari, Edge эсвэл Firefox-оор нээнэ үү.',guestName:'Таны нэр',guestLead:'Таныг Амжилтын академийн онлайн уулзалтад урьжээ. Нэрээ оруулаад «Нэгдэх»-ийг дарна уу.',screenTip:'Видеог дуутай нь үзүүлэхийн тулд хөтчийн табыг сонгоод «Табын дууг хуваалцах»-ыг асаана уу.',material:'Материал',pickLead:'Видео сонгоно уу — бүх оролцогчид нээгдэх бөгөөд үзүүлэхийг та удирдана.',noVideos:'Одоогоор байршуулсан видео хичээл алга.',closeShow:'Материалыг хаах',soundOn:'Дууг асаах',showingBy:'Үзүүлж байна: {n}',allowMedia:'Камер, микрофоныг зөвшөөрөх',appHint:'Холбоос Telegram эсвэл WhatsApp дотор нээгдсэн бол Safari эсвэл Chrome-оор нээнэ үү.',noCamTag:'камергүй',noMicTag:'микрофонгүй',myLink:'Уулзалтын таны холбоос',myLinkLead:'Холбоос үргэлж ижил — үүнийгээ тухай бүр илгээнэ, шинээр үүсгэх шаардлагагүй.',share:'Хуваалцах',shareText:'Амжилтын академи дахь миний онлайн уулзалтад нэгдээрэй:',renew:'Шинэ холбоос',renewAsk:'Шинэ холбоос үүсгэх үү? Хуучин нь ажиллахаа болино — оролцогчдод шинийг илгээнэ үү.',renewed:'Шинэ холбоос бэлэн',iosHint:'iPhone дээр: «Тохиргоо» → «{b}» → «Камер», «Микрофон»-ыг асаагаад холбоосыг хааж дахин нээнэ үү.',tapSound:'Оролцогчдыг сонсохын тулд дарна уу',noMic:'Микрофон ашиглах боломжгүй — таныг харж байгаа ч сонсохгүй.',bg:'Дэвсгэр',bgNone:'Эффектгүй',bgBlur:'Дэвсгэрийг бүдгэрүүлэх',bgLoading:'Дэвсгэрийн эффектийг асааж байна…',bgFail:'Энэ төхөөрөмж дээр дэвсгэрийн эффект ажиллахгүй.',topic:'Уулзалтын сэдэв',topicPh:'Жишээ нь: Бизнестэй танилцах',save:'Хадгалах',saved:'Сэдэв хадгалагдлаа',volume:'Видеоны дуу',organizer:'Зохион байгуулагч',guestTag:'Зочин',grant:'Үзүүлэхийг зөвшөөрөх',revoke:'Зөвшөөрлийг цуцлах',granted:'Зохион байгуулагч танд дэлгэц, материал үзүүлэхийг зөвшөөрлөө',revoked:'Зохион байгуулагч үзүүлэх эрхийг цуцаллаа',canPresent:'Дэлгэц, материал үзүүлж чадна',manage:'Удирдлага',muteMic:'Микрофон унтраах',askMic:'Микрофон асаахыг хүсэх',camOff:'Камер унтраах',askCam:'Камер асаахыг хүсэх',askBoth:'Камер, микрофон асаахыг хүсэх',muteAll:'Бүгдийн микрофон унтраах',camAll:'Бүгдийн камер унтраах',askAll:'Бүгдээс камер, микрофон асаахыг хүсэх',makeHost:'Зохион байгуулагч болгох',unHost:'Зохион байгуулагчийн эрх цуцлах',reqMic:'Зохион байгуулагч микрофоноо асаахыг хүсэж байна',reqCam:'Зохион байгуулагч камераа асаахыг хүсэж байна',reqBoth:'Зохион байгуулагч камер, микрофоноо асаахыг хүсэж байна',turnOn:'Асаах',notNow:'Одоо биш',mutedBy:'Зохион байгуулагч таны микрофоныг унтраалаа',camOffBy:'Зохион байгуулагч таны камерыг унтраалаа',nowHost:'Танд зохион байгуулагчийн эрх өглөө',notHost:'Зохион байгуулагчийн эрх цуцлагдлаа',sent:'Илгээгдлээ',partnerTag:'Түнш',site:'Сайт',stopSite:'Сайт үзүүлэхийг зогсоох',siteOn:'Оролцогчид сайтыг харж байна. Хэсгүүдээр шилжээрэй — тэд таны харж буйг харна.',siteTip:'Хөтчийн цонхонд энэ табыг сонгоод «Хуваалцах» дарна уу.',expand:'Уулзалтыг томруулах',tiny:'Тэмдэг болгон хураах',tinyOpen:'Уулзалтыг харуулах',dragHint:'Цонхыг хуруугаараа чирнэ үү',collapse:'Уулзалтыг жижигрүүлэх',speed:'Хурд',timeLeft:'Үлдсэн',endedYou:'Зохион байгуулагч уулзалтыг дуусгалаа.'},
  ky:{micTimeout:'Браузер микрофон суроосуна жооп берген жок. Баракты жаңыртып, браузер сураганда «Уруксат берүү» баскычын басыңыз. Шилтеме WhatsApp, Telegram же Instagram ичинде ачылса, аны Safari же Chrome аркылуу ачыңыз.',hostAway:'Уюштуруучу жолугушуудан чыкты. Кайтпаса, жолугушуу {t} кийин жабылат.',hostGone:'Уюштуруучу жолугушуудан чыгып, 5 мүнөттүн ичинде кайтпады — жолугушуу жабылды. Уюштуруучу кайтканда шилтеме аркылуу кайра кире аласыз.',kickBtn:'Жолугушуудан чыгаруу',kickAsk:'«{n}» жолугушуудан чыгарылсынбы? Ал шилтеме аркылуу кайра кире алат.',kickedYou:'Уюштуруучу сизди жолугушуудан чыгарды.',kickedOk:'Катышуучу жолугушуудан чыгарылды',renameBtn:'Аты',renameTitle:'Бул жолугушуудагы атыңыз',renameLead:'Катышуучулар сизди жолугушуу аягына чейин ушул ат менен көрүшөт. Кийинки жолугушууда кайра профилдеги ат болот.',renamed:'Аты өзгөртүлдү',langTitle:'Интерфейс жана материалдардын тили',langNote:'Кийинки материал жаңы тилде ачылат',micShowOff:'Видео учурунда микрофон өчүрүлгөн — сабактын үнү катуураак. Тыныгууда өзү күйөт.',volHint:'үн — телефондун баскычтары менен',camsPaused:'камералар тыныгууда — интернет сабакка берилди',rate0:'Стандарттык',rate1:'Тез',awayTag:'колдонмону кичирейтти',qLoading:'жүктөлүүдө',qLite:'жеңил видео',qAudio:'үн гана',qAudioNote:'Интернет начар — үн гана',qLiteNote:'Интернет начар — жеңил видео күйдү',qBest:'Эң жакшы сапат',title:'Онлайн жолугушуулар',lead:'Катышуучуларга өз шилтемеңизди жөнөтүп, түз эле кабинетте видео аркылуу сүйлөшүңүз — Zoom жана башка программаларсыз. Бир убакта — {n} кишиге чейин.',ph:'Жолугушуунун аталышы (милдеттүү эмес)',create:'Жолугушуу түзүү',mine:'Менин бөлмөлөрүм',empty:'Азырынча бөлмөңүз жок. Биринчи жолугушууну түзүңүз.',enter:'Кирүү',copy:'Шилтемени көчүрүү',copied:'Шилтеме көчүрүлдү',end:'Аяктоо',reopen:'Кайра ачуу',del:'Өчүрүү',delAsk:'Бул бөлмө өчүрүлсүнбү? Анын шилтемеси иштебей калат.',endAsk:'Жолугушуу аяктасынбы? Бардык катышуучулар чыгат, бөлмөнү кайра ачмайынча шилтеме иштебейт.',live:'Азыр бөлмөдө: {n}',ended:'Аяктады',untitled:'Жолугушуу',byLink:'Жолугушуунун шилтемеси барбы? Аны бул жерге коюңуз',linkPh:'Жолугушуунун шилтемеси же коду',how:'Кантип иштейт',how1:'Өз шилтемеңизди көчүрүп, катышуучуларга жөнөтүңүз — WhatsApp, Telegram же ыңгайлуу жол менен.',how2:'Катышуучулар шилтемени ачышат. Талапкерге катталуунун кереги жок — атын жазуу жетиштүү. Бөлмөдө бир убакта — {n} кишиге чейин.',how3:'Компьютерде жана телефондо браузерде иштейт. Браузер камера менен микрофонго уруксат сурайт — «Уруксат берүү» баскычын басыңыз.',host:'Уюштуруучу',joinBtn:'Кошулуу',joinLead:'Кирээрден мурун камера менен микрофон туташканын текшериңиз.',cancel:'Жокко чыгаруу',you:'Сиз',mic:'Микрофон',cam:'Камера',screen:'Экран',stopScreen:'Көрсөтүүнү токтотуу',leave:'Чыгуу',link:'Шилтеме',waiting:'Азырынча бөлмөдө сиз гана барсыз. Шилтемени катышуучуларга жөнөтүңүз.',connecting:'Туташууда…',reconnecting:'Байланыш үзүлдү, кайра туташып жатабыз…',noMedia:'Камера менен микрофонго уруксат жок. Браузердин жөндөөлөрүнөн уруксат бериңиз — азырынча жолугушууда видео жана үнсүз катышып жатасыз.',noCam:'Камера жеткиликсиз — жолугушууда үн менен гана катышып жатасыз.',notFound:'Жолугушуу табылган жок. Шилтемени текшериңиз.',meetEnded:'Бул жолугушуу аяктады.',meetFull:'Бөлмөдө буга чейин {n} киши бар — бул эң көп саны.',restricted:'Жолугушууга кошулуу үчүн кабинетиңизге кириңиз.',error:'Туташуу мүмкүн болгон жок. Кайра аракет кылыңыз.',noRtc:'Бул браузер видеожолугушууларды колдобойт. Шилтемени Chrome, Safari, Edge же Firefox’то ачыңыз.',guestName:'Атыңыз',guestLead:'Сизди Ийгилик академиясынын онлайн жолугушуусуна чакырышты. Атыңызды жазып, «Кошулуу» баскычын басыңыз.',screenTip:'Видеону үнү менен көрсөтүү үчүн браузердин өтмөгүн тандап, «Өтмөктүн үнүн бөлүшүү» дегенди күйгүзүңүз.',material:'Материал',pickLead:'Видео тандаңыз — ал бардык катышуучуларда ачылат, ал эми көрсөтүүнү сиз башкарасыз.',noVideos:'Азырынча жүктөлгөн видеосабактар жок.',closeShow:'Материалды жабуу',soundOn:'Үндү күйгүзүү',showingBy:'Көрсөтүүдө: {n}',allowMedia:'Камера менен микрофонго уруксат берүү',appHint:'Шилтеме Telegram же WhatsApp ичинде ачылса, аны Safari же Chrome’до ачыңыз.',noCamTag:'камерасыз',noMicTag:'микрофонсуз',myLink:'Жолугушуулар үчүн шилтемеңиз',myLinkLead:'Шилтеме дайыма бирдей — аны ар жолу жөнөтүңүз, жаңысын түзүүнүн кереги жок.',share:'Бөлүшүү',shareText:'Ийгилик академиясындагы онлайн жолугушууга кошулуңуз:',renew:'Жаңы шилтеме',renewAsk:'Жаңы шилтеме түзүлсүнбү? Эскиси иштебей калат — катышуучуларга жаңысын жөнөтүңүз.',renewed:'Жаңы шилтеме даяр',iosHint:'iPhone’до: «Жөндөөлөр» → «{b}» → «Камера» менен «Микрофонду» күйгүзүп, шилтемени жаап, кайра ачыңыз.',tapSound:'Катышуучуларды угуу үчүн басыңыз',noMic:'Микрофон жеткиликсиз — сизди көрүшөт, бирок угушпайт.',bg:'Фон',bgNone:'Эффектсиз',bgBlur:'Фонду бүдөмүктөтүү',bgLoading:'Фон эффекти күйгүзүлүүдө…',bgFail:'Бул түзмөктө фон эффекти жеткиликсиз.',topic:'Жолугушуунун темасы',topicPh:'Мисалы: Бизнес менен таанышуу',save:'Сактоо',saved:'Тема сакталды',volume:'Видеонун үнү',organizer:'Уюштуруучу',guestTag:'Конок',grant:'Көрсөтүүгө уруксат берүү',revoke:'Уруксатты алуу',granted:'Уюштуруучу сизге экранды жана материалдарды көрсөтүүгө уруксат берди',revoked:'Уюштуруучу көрсөтүү укугун алып салды',canPresent:'Экранды жана материалдарды көрсөтө алат',manage:'Башкаруу',muteMic:'Микрофонду өчүрүү',askMic:'Микрофонду күйгүзүүнү суроо',camOff:'Камераны өчүрүү',askCam:'Камераны күйгүзүүнү суроо',askBoth:'Камера менен микрофонду күйгүзүүнү суроо',muteAll:'Баарынын микрофонун өчүрүү',camAll:'Баарынын камерасын өчүрүү',askAll:'Баарынан камера менен микрофонду күйгүзүүнү суроо',makeHost:'Уюштуруучу кылуу',unHost:'Уюштуруучу ролун алуу',reqMic:'Уюштуруучу микрофонду күйгүзүүнү суранып жатат',reqCam:'Уюштуруучу камераны күйгүзүүнү суранып жатат',reqBoth:'Уюштуруучу камера менен микрофонду күйгүзүүнү суранып жатат',turnOn:'Күйгүзүү',notNow:'Азыр эмес',mutedBy:'Уюштуруучу микрофонуңузду өчүрдү',camOffBy:'Уюштуруучу камераңызды өчүрдү',nowHost:'Сизге уюштуруучу ролу берилди',notHost:'Уюштуруучу ролу алынды',sent:'Жөнөтүлдү',partnerTag:'Өнөктөш',site:'Сайт',stopSite:'Сайтты көрсөтүүнү токтотуу',siteOn:'Катышуучулар сайтты көрүп жатышат. Бөлүмдөргө өтүңүз — алар сиз көргөндү көрүшөт.',siteTip:'Браузер терезесинде ушул өтмөктү тандап, «Бөлүшүү» баскычын басыңыз.',expand:'Жолугушууну чоңойтуу',tiny:'Белгиге жыйноо',tinyOpen:'Жолугушууну көрсөтүү',dragHint:'Терезени манжаңыз менен сүйрөңүз',collapse:'Жолугушууну кичирейтүү',speed:'Ылдамдык',timeLeft:'Калды',endedYou:'Уюштуруучу жолугушууну аяктады.'},
};
// profile photo on the meeting cover (shown while the camera is off); members pick it from the gallery
const MT_PHOTO_TX={
  ru:{photoBtn:'Фото',photoTitle:'Загрузить фото профиля из галереи — его увидят, когда камера выключена',photoSaved:'Фото профиля обновлено'},
  az:{photoBtn:'Şəkil',photoTitle:'Qalereyadan profil şəkli yükləyin — kamera sönülü olanda onu görəcəklər',photoSaved:'Profil şəkli yeniləndi'},
  en:{photoBtn:'Photo',photoTitle:'Upload a profile photo from your gallery — others see it while your camera is off',photoSaved:'Profile photo updated'},
  tr:{photoBtn:'Fotoğraf',photoTitle:'Galeriden profil fotoğrafı yükleyin — kameranız kapalıyken görünür',photoSaved:'Profil fotoğrafı güncellendi'},
  uk:{photoBtn:'Фото',photoTitle:'Завантажте фото профілю з галереї — його побачать, коли камеру вимкнено',photoSaved:'Фото профілю оновлено'},
  ka:{photoBtn:'ფოტო',photoTitle:'ატვირთეთ პროფილის ფოტო გალერეიდან — მას დაინახავენ, როცა კამერა გამორთულია',photoSaved:'პროფილის ფოტო განახლდა'},
  uz:{photoBtn:'Surat',photoTitle:'Galereyadan profil suratini yuklang — kamera o‘chiq bo‘lganda uni ko‘rishadi',photoSaved:'Profil surati yangilandi'},
  kk:{photoBtn:'Сурет',photoTitle:'Галереядан профиль суретін жүктеңіз — камера өшірулі кезде оны көреді',photoSaved:'Профиль суреті жаңартылды'},
  mn:{photoBtn:'Зураг',photoTitle:'Галерейгаас профайл зураг оруулна уу — камер унтарсан үед түүнийг харна',photoSaved:'Профайл зураг шинэчлэгдлээ'},
  ky:{photoBtn:'Сүрөт',photoTitle:'Галереядан профиль сүрөтүн жүктөңүз — камера өчүк кезде аны көрүшөт',photoSaved:'Профиль сүрөтү жаңыланды'}
};
for(const [l,t] of Object.entries(MT_PHOTO_TX)) MEET_TX[l]=Object.assign(MEET_TX[l]||{},t);
const MT_MIC_TX={
  ru:{micShowOff:'Микрофон выключен на время видео — так звук урока громче. Чтобы говорить, нажмите «Микрофон».',micDenied:'Браузер запретил микрофон. Нажмите значок слева от адреса сайта (на iPhone/iPad: «Настройки» → браузер) и разрешите «Микрофон», затем нажмите «Микрофон» снова.',micInUse:'Микрофон занят другой программой (Zoom, WhatsApp, звонок). Закройте её и нажмите «Микрофон» снова.',micMissing:'Микрофон не найден. Подключите наушники с микрофоном и нажмите «Микрофон» снова.'},
  az:{micShowOff:'Video zamanı mikrofon sönülüdür — belə dərsin səsi daha ucadır. Danışmaq üçün «Mikrofon» düyməsinə basın.',micDenied:'Brauzer mikrofona icazə vermədi. Sayt ünvanının solundakı nişana basın (iPhone/iPad-də: «Ayarlar» → brauzer) və «Mikrofon»a icazə verin, sonra yenidən «Mikrofon»a basın.',micInUse:'Mikrofonu başqa proqram istifadə edir (Zoom, WhatsApp, zəng). Onu bağlayın və yenidən «Mikrofon»a basın.',micMissing:'Mikrofon tapılmadı. Mikrofonlu qulaqlıq qoşun və yenidən «Mikrofon»a basın.'},
  en:{micShowOff:'Your microphone is off during the video so the lesson sounds louder. To speak, tap «Microphone».',micDenied:'The browser blocked the microphone. Tap the icon left of the site address (on iPhone/iPad: Settings → your browser), allow «Microphone», then tap «Microphone» again.',micInUse:'Another app is using the microphone (Zoom, WhatsApp, a call). Close it and tap «Microphone» again.',micMissing:'No microphone found. Connect a headset with a microphone and tap «Microphone» again.'},
  tr:{micShowOff:'Video sırasında mikrofon kapalıdır — böylece dersin sesi daha yüksek olur. Konuşmak için «Mikrofon»a dokunun.',micDenied:'Tarayıcı mikrofonu engelledi. Site adresinin solundaki simgeye dokunun (iPhone/iPad’de: Ayarlar → tarayıcı), «Mikrofon»a izin verin ve tekrar «Mikrofon»a dokunun.',micInUse:'Mikrofonu başka bir uygulama kullanıyor (Zoom, WhatsApp, arama). Onu kapatın ve tekrar «Mikrofon»a dokunun.',micMissing:'Mikrofon bulunamadı. Mikrofonlu kulaklık bağlayın ve tekrar «Mikrofon»a dokunun.'},
  uk:{micShowOff:'Мікрофон вимкнено на час відео — так звук уроку гучніший. Щоб говорити, натисніть «Мікрофон».',micDenied:'Браузер заборонив мікрофон. Натисніть значок ліворуч від адреси сайту (на iPhone/iPad: «Параметри» → браузер), дозвольте «Мікрофон» і знову натисніть «Мікрофон».',micInUse:'Мікрофон зайнятий іншою програмою (Zoom, WhatsApp, дзвінок). Закрийте її і знову натисніть «Мікрофон».',micMissing:'Мікрофон не знайдено. Підключіть навушники з мікрофоном і знову натисніть «Мікрофон».'},
  ka:{micShowOff:'ვიდეოს დროს მიკროფონი გამორთულია — ასე გაკვეთილის ხმა უფრო ხმამაღალია. სალაპარაკოდ დააჭირეთ «მიკროფონს».',micDenied:'ბრაუზერმა მიკროფონი დაბლოკა. დააჭირეთ ხატულას საიტის მისამართის მარცხნივ (iPhone/iPad-ზე: «პარამეტრები» → ბრაუზერი), დაუშვით «მიკროფონი» და კვლავ დააჭირეთ «მიკროფონს».',micInUse:'მიკროფონს სხვა პროგრამა იყენებს (Zoom, WhatsApp, ზარი). დახურეთ ის და კვლავ დააჭირეთ «მიკროფონს».',micMissing:'მიკროფონი ვერ მოიძებნა. შეაერთეთ ყურსასმენი მიკროფონით და კვლავ დააჭირეთ «მიკროფონს».'},
  uz:{micShowOff:'Video vaqtida mikrofon o‘chiq — shunda dars ovozi balandroq. Gapirish uchun «Mikrofon»ni bosing.',micDenied:'Brauzer mikrofonni taqiqladi. Sayt manzilining chap tomonidagi belgini bosing (iPhone/iPad’da: «Sozlamalar» → brauzer), «Mikrofon»ga ruxsat bering va yana «Mikrofon»ni bosing.',micInUse:'Mikrofonni boshqa dastur ishlatmoqda (Zoom, WhatsApp, qo‘ng‘iroq). Uni yoping va yana «Mikrofon»ni bosing.',micMissing:'Mikrofon topilmadi. Mikrofonli quloqchin ulang va yana «Mikrofon»ni bosing.'},
  kk:{micShowOff:'Бейне кезінде микрофон өшірулі — сонда сабақтың дыбысы қаттырақ. Сөйлеу үшін «Микрофонды» басыңыз.',micDenied:'Браузер микрофонға тыйым салды. Сайт мекенжайының сол жағындағы белгіні басыңыз (iPhone/iPad-та: «Параметрлер» → браузер), «Микрофонға» рұқсат беріп, «Микрофонды» қайта басыңыз.',micInUse:'Микрофонды басқа бағдарлама пайдаланып тұр (Zoom, WhatsApp, қоңырау). Оны жауып, «Микрофонды» қайта басыңыз.',micMissing:'Микрофон табылмады. Микрофоны бар құлаққапты қосып, «Микрофонды» қайта басыңыз.'},
  mn:{micShowOff:'Видео үзэх үед микрофон унтарсан — ингэснээр хичээлийн дуу илүү чанга. Ярихын тулд «Микрофон»-ыг дарна уу.',micDenied:'Хөтөч микрофоныг хориглосон. Сайтын хаягийн зүүн талын тэмдгийг дарж (iPhone/iPad дээр: «Тохиргоо» → хөтөч) «Микрофон»-ыг зөвшөөрөөд «Микрофон»-ыг дахин дарна уу.',micInUse:'Микрофоныг өөр програм ашиглаж байна (Zoom, WhatsApp, дуудлага). Түүнийг хаагаад «Микрофон»-ыг дахин дарна уу.',micMissing:'Микрофон олдсонгүй. Микрофонтой чихэвч холбоод «Микрофон»-ыг дахин дарна уу.'},
  ky:{micShowOff:'Видео учурунда микрофон өчүк — ошондо сабактын үнү катуураак. Сүйлөө үчүн «Микрофонду» басыңыз.',micDenied:'Браузер микрофонго тыюу салды. Сайттын дарегинин сол жагындагы белгини басыңыз (iPhone/iPad’те: «Жөндөөлөр» → браузер), «Микрофонго» уруксат берип, «Микрофонду» кайра басыңыз.',micInUse:'Микрофонду башка программа колдонуп жатат (Zoom, WhatsApp, чалуу). Аны жаап, «Микрофонду» кайра басыңыз.',micMissing:'Микрофон табылган жок. Микрофону бар кулакчын туташтырып, «Микрофонду» кайра басыңыз.'},
};
for(const [l,t] of Object.entries(MT_MIC_TX)) MEET_TX[l]=Object.assign(MEET_TX[l]||{},t);
// «Material»: lessons still closed by the order rule are shown with a lock, as in the Academy
const MT_SEQ_TX={
  ru:{seqLocked:'Откроется по порядку. Сейчас: «{0}»'},
  az:{seqLocked:'Ardıcıllıqla açılacaq. İndi: «{0}»'},
  en:{seqLocked:'Opens in order. Now: “{0}”'},
  tr:{seqLocked:'Sırayla açılır. Şimdi: «{0}»'},
  uk:{seqLocked:'Відкриється по черзі. Зараз: «{0}»'},
  ka:{seqLocked:'გაიხსნება რიგითობით. ახლა: «{0}»'},
  uz:{seqLocked:'Navbat bilan ochiladi. Hozir: «{0}»'},
  kk:{seqLocked:'Ретімен ашылады. Қазір: «{0}»'},
  mn:{seqLocked:'Дарааллаар нээгдэнэ. Одоо: «{0}»'},
  ky:{seqLocked:'Кезеги менен ачылат. Азыр: «{0}»'}
};
for(const [l,t] of Object.entries(MT_SEQ_TX)) MEET_TX[l]=Object.assign(MEET_TX[l]||{},t);
const mtt=(k,n)=>String((MEET_TX[state.lang]||MEET_TX.en)[k]??MEET_TX.en[k]).replace('{n}',n??mtData?.max??4);
let mtData=null, mtBusy=false, mtErr='';
let mt=null;              // the meeting this tab is in (or is about to join)
function mtIOS(){return /iPhone|iPad|iPod/.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);}
function mtBrowser(){const u=navigator.userAgent; return /CriOS/.test(u)?'Chrome':/FxiOS/.test(u)?'Firefox':/EdgiOS/.test(u)?'Edge':/GSA\//.test(u)?'Google':'Safari';}
function mtIsGuest(){return !(web.admin||(typeof authHasCabinet==='function'&&authHasCabinet()));}
function mtGuestName(v){try{if(v!==undefined)localStorage.setItem('academy:meet-name',v);return localStorage.getItem('academy:meet-name')||'';}catch{return v||'';}}
const MT_HAS_RTC=typeof RTCPeerConnection==='function'&&!!(navigator.mediaDevices&&navigator.mediaDevices.getUserMedia);

// the site hides its general toasts, so meetings show their own short notice (above the meeting screen too)
function mtNotice(text,ms){
  document.querySelector('.mt-toast')?.remove();
  const d=document.createElement('div'); d.className='mt-toast'; d.setAttribute('role','status'); d.textContent=text;
  document.body.append(d); setTimeout(()=>d.remove(),ms||3000);
  return d;
}
// the link carries the sender's cabinet language: a candidate without a cabinet sees the meeting in it
function mtLink(code){return location.origin+'/academy?l='+encodeURIComponent(state.lang||'ru')+'&v=meet#meet='+encodeURIComponent(code)+'&lang='+encodeURIComponent(state.lang||'ru');}
function mtCodeFrom(v){
  v=String(v||'').trim(); const m=v.match(/meet=([A-Za-z0-9_\-]{8,24})/); if(m) return m[1];
  return /^[A-Za-z0-9_\-]{8,24}$/.test(v)?v:'';
}
function mtErrText(e){const c=e&&e.message; return ['notFound','meetEnded','meetFull','restricted','noRtc'].includes(c)?mtt(c):mtt('error');}
async function mtLoad(){
  if(!online||mtBusy) return;
  mtBusy=true;
  try{mtData=await apiRaw('meet/room'); mtErr='';}catch(e){mtErr=mtErrText(e);}finally{mtBusy=false;}
  if(state.active==='meet'&&!document.getElementById('overlay').innerHTML) render();
}
function renderMeet(){
  const head=`<h1>${esc(mtt('title'))}</h1><p class="lead">${esc(mtt('lead'))}</p>`;
  if(!online) return head+`<div class="empty">${esc(ui('restricted'))}</div>`;
  if(!MT_HAS_RTC) return head+`<div class="empty">${esc(mtt('noRtc'))}</div>`;
  if(!mtData&&!mtErr){mtLoad(); return head+`<div class="empty">…</div>`;}
  if(mtErr&&!mtData) return head+`<div class="empty">${esc(mtErr)}</div>`;
  const r=mtData.room, canShare=!!navigator.share;
  return head+`<article class="card mt-mine">
      <div class="mt-room-head"><span class="mt-room-ic">🎥</span><div class="mt-room-who"><h3>${esc(mtt('myLink'))}</h3><p class="small muted">${esc(mtt('myLinkLead'))}</p></div>
        ${r.live?`<span class="chip green">● ${esc(mtt('live',r.live))}</span>`:''}</div>
      <form class="mt-topic" id="mt-topic"><label class="field"><span>${esc(mtt('topic'))}</span>
        <span class="mt-topic-row"><input name="title" maxlength="80" value="${esc(r.title||'')}" placeholder="${esc(mtt('topicPh'))}">
        <button class="btn ghost" type="submit">${esc(mtt('save'))}</button></span></label></form>
      <div class="mt-link"><code>${esc(mtLink(r.code))}</code></div>
      <div class="mt-actions">
        <button class="btn" type="button" data-mt-open="${esc(r.code)}">▶ ${esc(mtt('enter'))}</button>
        <button class="btn ghost" type="button" data-mt-copy="${esc(r.code)}">🔗 ${esc(mtt('copy'))}</button>
        ${canShare?`<button class="btn ghost" type="button" data-mt-share="${esc(r.code)}">📤 ${esc(mtt('share'))}</button>`:''}
        <span class="spacer"></span><button class="btn ghost sm" type="button" data-mt-renew>↻ ${esc(mtt('renew'))}</button></div>
    </article>
    <div class="card mt-how"><h3>${esc(mtt('how'))}</h3><ol><li>${esc(mtt('how1'))}</li><li>${esc(mtt('how2'))}</li><li>${esc(mtt('how3'))}</li></ol></div>`;
}

// ------------------------------------------------------------ the meeting screen (outside #app, survives render())
function mtStage(){
  let s=document.getElementById('mt-stage');
  if(!s){s=document.createElement('div'); s.id='mt-stage'; s.setAttribute('role','dialog'); s.setAttribute('aria-modal','true'); document.body.append(s);}
  return s;
}
function mtOpen(code){
  if(!MT_HAS_RTC){siteDialog({text:mtt('noRtc')}); return;}
  if(mt&&mt.code===code) {mtStage().hidden=false; return;}
  if(mt) mtLeave(true);
  mt={code,phase:'pre',peer:null,pcs:{},names:{},states:{},out:[],local:null,camTrack:null,micTrack:null,screenTrack:null,
      mic:true,cam:true,ice:[],busy:false,lastSig:0,timer:0,fails:0,note:''};
  document.body.classList.add('mt-on');
  mtPre();
}
async function mtPre(){
  const s=mtStage(); s.hidden=false;
  s.innerHTML=`<div class="mt-pre card"><span class="mt-room-ic big">🎥</span><h2>…</h2></div>`;
  let info;
  try{info=await apiRaw('meet/info?code='+encodeURIComponent(mt.code));}
  catch(e){return mtFatal(mtErrText(e));}
  if(!mt) return;
  if(info.room.ended) return mtFatal(mtt('meetEnded'));
  const r=info.room;
  s.innerHTML=`<div class="mt-pre card"><span class="mt-room-ic big">🎥</span>
    <h2>${esc(r.title||mtt('untitled'))}</h2>
    <p class="muted">${esc(mtt('host'))}: <b>${esc(r.ownerName||'—')}</b>${r.live?` · ${esc(mtt('live',r.live))}`:''}</p>
    ${info.guest?`<p>${esc(mtt('guestLead'))}</p><label class="field"><span>${esc(mtt('guestName'))} *</span><input id="mt-name" maxlength="60" autocomplete="name" value="${esc(mtGuestName())}"></label>`:''}
    <p class="small muted">${esc(mtt('joinLead'))}</p>
    <div class="mt-pre-btns"><button class="btn" type="button" data-mt-join>▶ ${esc(mtt('joinBtn'))}</button>
    <button class="btn ghost" type="button" data-mt-cancel>${esc(mtt('cancel'))}</button></div></div>`;
  (s.querySelector('#mt-name:placeholder-shown')||s.querySelector('#mt-name')||s.querySelector('[data-mt-join]')).focus();
  mt.guest=!!info.guest;
}
function mtFatal(text){
  const s=mtStage(); s.hidden=false;
  mtStop();
  s.innerHTML=`<div class="mt-pre card"><span class="mt-room-ic big">🎥</span><p>${esc(text)}</p>
    <div class="mt-pre-btns"><button class="btn" type="button" data-mt-close>OK</button></div></div>`;
}
// some browsers (in-app browsers, a hidden permission sheet) never answer getUserMedia: give up after a while
function mtAskMedia(c,ms){ return Promise.race([navigator.mediaDevices.getUserMedia(c), new Promise((_,no)=>setTimeout(()=>{ const e=new Error('timeout'); e.name='TimeoutError'; no(e); },ms||12000))]); }
// what went wrong with the camera / microphone on this device goes to the server log (no personal data)
function mtDiag(where,err){ mtDiagSend('media-'+where,{err:String(err||''),inApp:/FBAN|FBAV|Instagram|Telegram|WhatsApp|Line\/|wv\)/i.test(navigator.userAgent)}); }
async function mtGetMedia(){
  const v={width:{ideal:1280},height:{ideal:720},aspectRatio:{ideal:16/9},frameRate:{ideal:24,max:30},facingMode:'user'};
  const a={echoCancellation:true,noiseSuppression:true,autoGainControl:true};
  const md=navigator.mediaDevices; mt.mediaErr='';
  const ask=async c=>{ try{ return await mtAskMedia(c,15000); }catch(e){ if(!mt.mediaErr) mt.mediaErr=(e&&e.name)||'Error'; return null; } };
  let st=await ask({audio:a,video:v});
  if(!st&&mt.mediaErr!=='NotAllowedError') st=await ask({audio:true,video:true});   // some phones reject the detailed settings
  if(st) return st;
  const au=await ask({audio:a}), vi=await ask({video:true});
  if(au&&vi) return new MediaStream([...au.getAudioTracks(),...vi.getVideoTracks()]);
  if(au){ mt.note=mtt('noCam'); return au; }
  if(vi){ mt.note=mtt('noMic'); mtDiag('join-nomic',mt.mediaErr); return vi; }
  mt.note=mtt('noMedia'); mtDiag('join-nomedia',mt.mediaErr); return new MediaStream();
}
async function mtJoin(){
  const s=mtStage(); const b=s.querySelector('[data-mt-join]');
  if(mt.guest){ const f=s.querySelector('#mt-name'); const n=(f&&f.value||'').trim(); if(!n){f&&f.focus(); return;} mt.name=n; mtGuestName(n); }
  if(b) b.disabled=true;
  mtAudioCtx();
  const st=await mtGetMedia(); if(!mt){st.getTracks().forEach(t=>t.stop()); return;}
  mt.local=st; mt.micTrack=st.getAudioTracks()[0]||null; mt.camTrack=st.getVideoTracks()[0]||null;
  mt.mic=!!mt.micTrack; mt.cam=!!mt.camTrack;
  try{await mtEnter();}catch(e){return mtFatal(mtErrText(e));}
}
async function mtEnter(){
  const d=await apiRaw('meet/join',{code:mt.code,name:mt.name||'',alias:(!mt.guest&&mt.shownName)||undefined});
  if(!mt) {apiRaw('meet/leave',{code:d.room.code,peer:d.peer}).catch(()=>{}); return;}
  Object.assign(mt,{peer:d.peer,ice:d.iceServers||[],room:d.room,phase:'in',fails:0,guestKey:d.guestKey||null,me:d.me||{},roles:{}});
  if(!mt.myName) mt.myName=d.name||'';
  for(const p of d.peers) mt.roles[p.peer]=p;
  mtDraw();
  mtPhotoLoad();
  mtFxRestore();          // not awaited: the connections start at once, the background effect follows when loaded
  for(const p of d.peers){mt.names[p.peer]=p.name; await mtCall(p.peer);}
  clearInterval(mt.rtcTimer); mt.rtcTimer=setInterval(mtRtcWatch,5000);
  clearInterval(mt.camTimer); mt.camTimer=setInterval(mtCamKeep,1000);
  // the lessons a meeting starts with are loaded ahead while people greet each other
  setTimeout(()=>{ if(mt&&typeof vpPreload==='function'&&!mt.show) for(const k of ['p2','m1']){ const x=mtVideos().find(v=>v.key===k); if(x) vpPreload(x.src,180,true); } },8000);
  mtPoll();
}
// ---- connections: the newcomer offers to everyone already in the room; every pair has one connection
function mtPc(id){
  if(mt.pcs[id]) return mt.pcs[id];
  const pc=new RTCPeerConnection({iceServers:mt.ice});
  const c={pc,id,stream:new MediaStream(),pending:[],offerer:false};
  mt.pcs[id]=c;
  pc.onicecandidate=e=>{ if(e.candidate) mtSend(id,'ice',e.candidate.toJSON()); };
  pc.ontrack=e=>{ if(!c.stream.getTracks().includes(e.track)) c.stream.addTrack(e.track); e.track.onunmute=()=>mtTile(id); mtTile(id); };
  pc.onconnectionstatechange=()=>{
    const st=pc.connectionState; mtTile(id);
    if(st==='failed'&&c.offerer) mtRestart(c);
    if(st==='disconnected'&&c.offerer){clearTimeout(c.rt); c.rt=setTimeout(()=>{ if(pc.connectionState==='disconnected') mtRestart(c); },4000);}
    if(st==='connected') mtSend(id,'state',mtMyState());
  };
  return c;
}
async function mtAttach(c){
  // two two-way slots (sound, picture) on every connection; switching camera / screen just swaps the track.
  // The tracks are attached (awaited) before the offer / answer is made: Safari on iPhone otherwise may not send them.
  const ts=c.pc.getTransceivers();
  const want={audio:(mt.mix&&mt.mix.track)||mt.micTrack,video:mt.screenTrack||mtCamOut()};
  for(const kind of ['audio','video']){
    let t=ts.find(x=>(x.receiver.track&&x.receiver.track.kind)===kind);
    if(!t){ t=want[kind]&&mt.local?c.pc.addTransceiver(want[kind],{direction:'sendrecv',streams:[mt.local]}):c.pc.addTransceiver(kind,{direction:'sendrecv'}); continue; }
    t.direction='sendrecv';
    try{ await t.sender.replaceTrack(want[kind]||null); }catch{}
    if(want[kind]&&mt.local) try{t.sender.setStreams&&t.sender.setStreams(mt.local);}catch{}
  }
}
async function mtCall(id){
  const c=mtPc(id); c.offerer=true; await mtAttach(c);
  await c.pc.setLocalDescription(await c.pc.createOffer());
  mtSend(id,'offer',{type:c.pc.localDescription.type,sdp:c.pc.localDescription.sdp});
}
async function mtRestart(c){
  try{ await c.pc.setLocalDescription(await c.pc.createOffer({iceRestart:true}));
       mtSend(c.id,'offer',{type:c.pc.localDescription.type,sdp:c.pc.localDescription.sdp}); }catch{}
}
async function mtSignal(s){
  try{ return await mtSignal1(s); }
  catch(e){ mtDiagSend('sig-err',{kind:s&&s.kind,why:String((e&&(e.name+' '+(e.message||'')))||e).slice(0,160)});
    const c=mt&&s&&mt.pcs[s.from]; if(c&&(s.kind==='offer'||s.kind==='answer')) setTimeout(()=>{ if(mt&&mt.pcs[c.id]===c) mtRestart(c); },1500); }
}
async function mtSignal1(s){
  const id=s.from;
  if(s.kind==='state'){mt.states[id]=s.data||{}; mtTile(id); mtCamLight(); return;}
  if(s.kind==='cmd'){ mtCommand((s.data||{}).action); return; }
  if(s.kind==='offer'){
    const c=mtPc(id);
    // both sides reconnecting at once: the one that called first keeps its offer, the other gives way
    if(c.pc.signalingState==='have-local-offer'){ if(c.offerer) return; try{ await c.pc.setLocalDescription({type:'rollback'}); }catch{} }
    await c.pc.setRemoteDescription(s.data);
    await mtAttach(c);
    await c.pc.setLocalDescription(await c.pc.createAnswer());
    mtSend(id,'answer',{type:c.pc.localDescription.type,sdp:c.pc.localDescription.sdp});
    for(const x of c.pending.splice(0)) await c.pc.addIceCandidate(x).catch(()=>{});
    mtTile(id); return;
  }
  const c=mt.pcs[id]; if(!c) return;
  if(s.kind==='answer'){ if(c.pc.signalingState==='have-local-offer'){ await c.pc.setRemoteDescription(s.data); for(const x of c.pending.splice(0)) await c.pc.addIceCandidate(x).catch(()=>{}); } return; }
  if(s.kind==='ice'){ if(c.pc.remoteDescription) await c.pc.addIceCandidate(s.data).catch(()=>{}); else c.pending.push(s.data); }
}
function mtSend(to,kind,data){ if(!mt) return; mt.out.push({to,kind,data}); mt.lastSig=Date.now(); if(kind!=='ice') mtKick(); }
function mtKick(){ if(mt&&mt.phase==='in'&&!mt.busy){clearTimeout(mt.timer); mt.timer=setTimeout(mtPoll,40);} }
function mtClosePc(id){
  const c=mt.pcs[id]; if(!c) return;
  try{c.pc.close();}catch{} delete mt.pcs[id]; delete mt.states[id]; delete mt.names[id];
  document.querySelector(`[data-mt-tile="${CSS.escape(id)}"]`)?.remove(); mtLayout();
}
async function mtPoll(){
  if(!mt||mt.phase!=='in'||mt.busy) return;
  clearTimeout(mt.timer); mt.busy=true;
  // signals go in portions of at most ~24 KB (one connection description can be 10 KB+): a too big request was refused
  let n=0, size=0; while(n<mt.out.length&&n<40){ const l=JSON.stringify(mt.out[n]).length; if(n&&size+l>24000) break; size+=l; n++; }
  const out=mt.out.splice(0, n);
  let d=null;
  try{ d=await apiRaw('meet/poll',{code:mt.code,peer:mt.peer,signals:out,guestKey:mt.guestKey||undefined,away:mt.away||undefined},null,null,10000); mt.fails=0; mtBanner(''); }
  catch(e){
    if(!mt) return;
    mt.busy=false;
    if(e.message==='meetEnded') return mtFatal(mtt('endedYou'));
    if(e.message==='meetKicked') return mtFatal(mtt('kickedYou'));
    if(e.message==='meetClosed') return mtFatal(mtt('hostGone'));
    if(e.message==='meetGone'){ for(const id of Object.keys(mt.pcs)) mtClosePc(id); mt.out=[]; try{await mtEnter();}catch(x){mtFatal(mtErrText(x));} return; }
    if(e.message==='notFound'||e.message==='restricted') return mtFatal(mtErrText(e));
    mt.out.unshift(...out); mt.fails++; if(mt.fails>1) mtBanner(mtt('reconnecting'));
    mt.timer=setTimeout(mtPoll,Math.min(8000,1000*mt.fails)); return;
  }
  if(!mt) return;
  const here=new Set(d.peers.map(p=>p.peer));
  for(const p of d.peers){ const old=mt.roles[p.peer]; mt.roles[p.peer]=p; if(mt.names[p.peer]!==p.name||!old||old.present!==p.present||old.away!==p.away){mt.names[p.peer]=p.name; mtTile(p.peer);} }
  if(d.me){ const was=mtCanPresent(), wasHost=mtIsHost(); mt.me=d.me; const now=mtCanPresent(), nowHost=mtIsHost();
    if(was!==now&&!now){ if(mt.siteDom) mtSiteStop(); else if(mt.screenTrack) mtScreen(); document.getElementById('mt-pick')?.remove(); }
    if(wasHost!==nowHost) mtNotice((nowHost?'👑 ':'')+mtt(nowHost?'nowHost':'notHost'),3500);
    else if(was!==now) mtNotice((now?'✓ ':'')+mtt(now?'granted':'revoked'),3500);
    if(was!==now||wasHost!==nowHost){ mtCtl(); mtTile('me'); for(const id of Object.keys(mt.pcs)) mtTile(id); if(!nowHost) document.getElementById('mt-pmenu')?.remove(); } }
  if(typeof d.title==='string'&&d.title!==mt.room.title){ mt.room.title=d.title; const tt=document.getElementById('mt-title'); if(tt) tt.textContent='🎥 '+(d.title||mtt('untitled')); }
  for(const id of Object.keys(mt.pcs)) if(!here.has(id)) mtClosePc(id);
  for(const s of d.signals){ if(here.has(s.from)) mt.lastSig=Date.now(); try{await mtSignal(s);}catch{} }
  if(!mt) return;
  mt.busy=false;
  mtWaitNote(d.peers.length===0);
  if(d.hostGone!=null) mtBanner('⏳ '+mtt('hostAway').replace('{t}',Math.floor(d.hostGone/60)+':'+String(d.hostGone%60).padStart(2,'0')));
  mtShowApply(d.show, d.now);
  mtSiteApply(d.site);
  if(d.build&&typeof VC_MINE!=='undefined'&&VC_MINE&&d.build!==VC_MINE&&typeof vcBanner==='function') vcBanner();
  const settling=Date.now()-mt.lastSig<6000||Object.values(mt.pcs).some(c=>c.pc.connectionState!=='connected');
  mt.timer=setTimeout(mtPoll, mt.out.length?40:settling||mt.siteView?600:mt.show?1000:2000);
}
// Seen live (iPad and iPhone, with a background): the picture stood still until the person switched the camera off and on.
// Either the camera itself stopped giving frames (muted), or the hidden copy that the background is drawn from was paused by
// the phone; the others then got the same still frame over and over. Every second: the copy is played again, a copy that
// does not move is attached anew, and a silent camera is switched off and on, as the person did by hand.
function mtCamKeep(){
  if(!mt||mt.phase!=='in') return;
  mtPeerKeep();
  const cam=mt.camTrack, now=Date.now();
  if(!cam||cam.readyState!=='live'||!cam.enabled||mt.away||document.hidden){ mt.camMutedAt=0; return; }
  if(cam.muted){
    mt.camMutedAt=mt.camMutedAt||now;
    if(now-mt.camMutedAt>2000){ mt.camMutedAt=now; cam.enabled=false; setTimeout(()=>{ if(mt&&mt.camTrack===cam) cam.enabled=true; },200); mtCamKick('muted'); }
  } else mt.camMutedAt=0;
  const vids=[mt.fx&&!mt.fx.stopped&&mt.fx.src, document.querySelector('#mt-grid .mt-me video')].filter(v=>v&&v.srcObject);
  for(const v of vids){
    if(v.paused) v.play().catch(()=>{});
    const t=v.currentTime;
    if(v._kt!==t||v._km===undefined){ v._kt=t; v._km=now; continue; }
    if(now-v._km>2500){ v._km=now; const so=v.srcObject; v.srcObject=null; v.srcObject=so; v.play().catch(()=>{}); mtCamKick(mt.fx&&v===mt.fx.src?'bg':'self'); }
  }
}
// seen live (iPad): the app went to the background and back, the others' pictures stayed frozen though the connection
// kept bringing frames: the phone paused their <video>s and nothing played them again. Play them; a picture whose
// time stands still while it plays gets its stream attached again.
function mtPeerKeep(){
  if(mt.away||document.hidden) return;
  const now=Date.now();
  document.querySelectorAll('#mt-grid .mt-tile:not(.mt-me):not(.mt-novideo) video').forEach(v=>{
    if(!v.srcObject) return;
    if(v.paused){ v.play().catch(()=>{}); if(!v._pp){ v._pp=1; mtCamKick('peer-paused'); } return; }
    v._pp=0;
    const t=v.currentTime;
    if(v._kt!==t||v._km===undefined){ v._kt=t; v._km=now; return; }
    if(now-v._km>3000){ v._km=now; const so=v.srcObject; v.srcObject=null; v.srcObject=so; v.play().catch(()=>{}); mtCamKick('peer-still'); }
  });
}
function mtCamKick(why){
  if(mt.camKickAt&&Date.now()-mt.camKickAt<60000) return;      // one line a minute in the server log is enough
  mt.camKickAt=Date.now(); mtDiagSend('cam-kick',{why,fx:mt.fx?mt.fx.kind:''});
}
async function mtRtcWatch(){
  if(!mt||mt.phase!=='in') return;
  mtCamLight();
  for(const c of Object.values(mt.pcs)){
    let frames=0, bytes=0, pair=null, path='';
    try{
      const st=await c.pc.getStats(), by={}; st.forEach(x=>{by[x.id]=x;});
      st.forEach(x=>{ if(x.type==='inbound-rtp'&&x.kind==='video'){frames+=x.framesDecoded||0; bytes+=x.bytesReceived||0;}
        if(x.type==='transport'&&x.selectedCandidatePairId) pair=by[x.selectedCandidatePairId]; });
      if(!pair) st.forEach(x=>{ if(x.type==='candidate-pair'&&x.state==='succeeded'&&(x.nominated||x.selected)) pair=x; });
      if(pair){ const l=by[pair.localCandidateId]||{}, r=by[pair.remoteCandidateId]||{}; path=(l.candidateType||'?')+'/'+(l.protocol||'')+(l.relayProtocol?'-'+l.relayProtocol:'')+'>'+(r.candidateType||'?'); }
    }catch{}
    if(!mt||!mt.pcs[c.id]) return;
    const st=c.pc.connectionState, theirCam=(mt.states[c.id]||{}).cam===true&&!(mt.show&&(mtLowNet()||(mt.states[c.id]||{}).lowNet));
    c.frozen=st==='connected'&&theirCam&&c.lastFrames!==undefined&&frames===c.lastFrames?(c.frozen||0)+1:0;
    c.lastFrames=frames;
    c.bad=st==='failed'?(c.bad||0)+1:0;
    // seen live: a guest in the room, her tile only «connecting…»: an offer or answer got lost or the network path never
    // came up, and nothing tried again (only «failed» and a frozen picture were handled)
    c.stuck=(st==='new'||st==='connecting'||st==='disconnected'||c.pc.signalingState!=='stable')?(c.stuck||0)+1:0;
    const info={ev:'',st,ice:c.pc.iceConnectionState,path,frames,kb:Math.round(bytes/1024),peers:Object.keys(mt.pcs).length,turn:(mt.ice||[]).length>1,offerer:c.offerer};
    // the side that called restarts first; the other side only if nothing happened for a while
    if(c.frozen===(c.offerer?3:5)||c.frozen===12){ info.ev='frozen'; mtDiagSend('rtc',info); mtRestart(c); }
    else if(c.bad===(c.offerer?2:4)||c.bad===10){ info.ev='failed'; mtDiagSend('rtc',info); mtRestart(c); }
    else if(c.stuck&&(c.stuck===(c.offerer?3:5)||c.stuck%8===0)){ info.ev='stuck'; info.sig=c.pc.signalingState; mtDiagSend('rtc',info); mtRestart(c); }
    else if(!c.reported&&st==='connected'&&frames>0){ c.reported=1; if(path.startsWith('relay')){ info.ev='relay'; mtDiagSend('rtc',info); } }
  }
}
function mtMyState(){return {hasMic:!!mt.micTrack,hasCam:!!mt.camTrack,mic:!!(mt.micTrack&&mt.micTrack.enabled),cam:!!(mt.screenTrack||(mt.camTrack&&mt.camTrack.enabled)),screen:!!mt.screenTrack,showq:mt.showNote||'',away:!!mt.away,lowNet:mtLowNet(),photo:mt.photo||''};}
function mtBroadcast(){ for(const id of Object.keys(mt.pcs)) mtSend(id,'state',mtMyState()); }

// ---- drawing
function mtInitials(n){return String(n||'?').split(/\s+/).filter(Boolean).slice(0,2).map(w=>w[0]).join('').toUpperCase()||'?';}
function mtDraw(){
  const s=mtStage(); s.hidden=false;
  s.innerHTML=mtHtml();
  mtTile('me'); mtCtl();
}
// the organizer switches the language in the meeting: the cabinet, the meeting buttons and the lesson list follow
const MT_LANGS=['ru','tr','az'];
function mtRelabel(){
  if(!mt||mt.phase!=='in') return;
  const s=mtStage(), tmp=document.createElement('div'); tmp.innerHTML=mtHtml();
  for(const sel of ['.mt-bar-top','#mt-note','#mt-wait','.mt-bar']){ const a=s.querySelector(sel), b=tmp.querySelector(sel); if(a&&b){ if(sel!=='.mt-bar-top'&&sel!=='.mt-bar') b.hidden=a.hidden; a.replaceWith(b); } }
  document.getElementById('mt-pick')?.remove();
  mtCtl(); mtTile('me'); for(const id of Object.keys(mt.pcs)) mtTile(id);
}
function mtRename(){
  document.getElementById('mt-rename')?.remove();
  const el=document.createElement('div'); el.id='mt-rename'; el.className='mt-pick';
  el.innerHTML=`<form class="mt-pick-box card mt-rename-box" id="mt-rename-form"><div class="mt-pick-head"><b>✏️ ${esc(mtt('renameTitle'))}</b><button class="btn ghost sm" type="button" data-mt-rename-close aria-label="${esc(mtt('cancel'))}">✕</button></div>
    <p class="small muted">${esc(mtt('renameLead'))}</p>
    <label class="field"><input name="name" maxlength="60" autocomplete="name" required value="${esc(mt.shownName||mt.myName||mt.name||'')}"></label>
    <div class="mt-pre-btns"><button class="btn" type="submit">${esc(mtt('save'))}</button><button class="btn ghost" type="button" data-mt-rename-close>${esc(mtt('cancel'))}</button></div></form>`;
  mtStage().append(el);
  const f=el.querySelector('input'); f.focus(); f.select();
}
function mtShareOk(){ return !!(navigator.mediaDevices&&navigator.mediaDevices.getDisplayMedia)&&!/Android|iPhone|iPad|iPod/i.test(navigator.userAgent); }
function mtHtml(){
  const shareOk=mtShareOk();
  return `<div class="mt-grip" data-mt-grip title="${esc(mtt('dragHint'))}"><span class="mt-grip-bar" aria-hidden="true"></span><button type="button" class="mt-grip-btn" data-mt-tiny title="${esc(mtt('tiny'))}" aria-label="${esc(mtt('tiny'))}">—</button></div><button type="button" class="mt-bubble" data-mt-bubble title="${esc(mtt('tinyOpen'))}" aria-label="${esc(mtt('tinyOpen'))}">👥<b></b></button><div class="mt-bar-top">${mt.room.mine?`<form class="mt-title-form" id="mt-title-form"><span aria-hidden="true">🎥</span><input name="title" maxlength="80" value="${esc(mt.room.title||'')}" placeholder="${esc(mtt('topicPh'))}" aria-label="${esc(mtt('topic'))}"><button type="submit" class="mt-ghost">✓</button></form>`:`<b id="mt-title">🎥 ${esc(mt.room.title||mtt('untitled'))}</b>`}${typeof mtScriptsHtml==='function'?mtScriptsHtml():''}<span class="mt-status" id="mt-status" role="status"></span>
      <button class="mt-ghost" type="button" data-mt-copy="${esc(mt.code)}">🔗 ${esc(mtt('link'))}</button>
      <button class="mt-ghost" type="button" data-mt-rename title="${esc(mtt('renameTitle'))}">✏️ ${esc(mtt('renameBtn'))}</button>
      ${mt.guest?'':`<span class="mt-lang" role="group" aria-label="${esc(mtt('langTitle'))}" title="${esc(mtt('langTitle'))}"${mtIsHost()?'':' hidden'}>${MT_LANGS.map(l=>`<button type="button" class="mt-ghost${state.lang===l?' on':''}" data-mt-lang="${l}" aria-pressed="${state.lang===l}">${l.toUpperCase()}</button>`).join('')}</span>`}</div>
    <div class="mt-grid" id="mt-grid"></div>
    <div class="mt-note" id="mt-note"${mt.note?'':' hidden'}>${esc(mt.note)}${mt.micTrack&&mt.camTrack?'':`<div class="mt-note-act"><button class="btn" type="button" data-mt-retry>🎙📷 ${esc(mtt('allowMedia'))}</button><span class="small">${esc(mtIOS()?mtt('iosHint').replace('{b}',mtBrowser()):mtt('appHint'))}</span>${mt.mediaErr?`<span class="small mt-err">${esc(mt.mediaErr)}</span>`:''}</div>`}</div>
    <div class="mt-wait" id="mt-wait" hidden>${esc(mtt('waiting'))} <button class="mt-ghost" type="button" data-mt-copy="${esc(mt.code)}">🔗 ${esc(mtt('copy'))}</button></div>
    <div class="mt-bar">
      <button type="button" class="mt-ctl" data-mt-mic aria-pressed="false"></button>
      <button type="button" class="mt-ctl" data-mt-cam aria-pressed="false"></button>
      ${shareOk?`<button type="button" class="mt-ctl" data-mt-screen${mtCanPresent()?'':' hidden'}></button>`:''}
      ${!mt.guest&&(!shareOk||MT_SITE_OK)?`<button type="button" class="mt-ctl" data-mt-site${mtCanPresent()?'':' hidden'}></button>`:''}<button type="button" class="mt-ctl" data-mt-mini hidden></button>
      <button type="button" class="mt-ctl" data-mt-bg${mt.camTrack?'':' disabled'}>✨ <span>${esc(mtt('bg'))}</span></button>
      ${mt.guest?'':`<button type="button" class="mt-ctl" data-mt-material${mtCanPresent()?'':' hidden'}>📺 <span>${esc(mtt('material'))}</span></button>`}
      <button type="button" class="mt-ctl" data-mt-manage${mtIsHost()?'':' hidden'}>👑 <span>${esc(mtt('manage'))}</span></button>
      <button type="button" class="mt-ctl mt-leave" data-mt-leave>✕ <span>${esc(mtt('leave'))}</span></button></div>`;
}
function mtCtl(){
  const s=mtStage(), set=(sel,on,ic,offIc,label,dis)=>{const b=s.querySelector(sel); if(!b) return; b.innerHTML=`${on?ic:offIc} <span>${esc(label)}</span>`; b.classList.toggle('off',!on); b.disabled=!!dis; b.setAttribute('aria-pressed',String(!on));};
  set('[data-mt-mic]',mt.micTrack&&mt.micTrack.enabled,'🎙','🔇',mtt('mic'),false);
  set('[data-mt-cam]',mt.camTrack&&mt.camTrack.enabled,'📷','🚫',mtt('cam'),!mt.camTrack);
  const can=mtCanPresent();
  s.querySelectorAll('[data-mt-screen],[data-mt-material],[data-mt-site]').forEach(b=>{ b.hidden=!can; });
  const si=s.querySelector('[data-mt-site]'); if(si){ si.innerHTML=`🌐 <span>${esc(mtt(mt.siteMode?'stopSite':'site'))}</span>`; si.title=mtt(mt.siteMode?'stopSite':'site'); si.classList.toggle('on',!!mt.siteMode); }
  const mi=s.querySelector('[data-mt-mini]'); if(mi){ const small=s.classList.contains('mt-mini'); mi.hidden=!(mt.siteMode||mt.siteView); mi.innerHTML=`${small?'⤢':'⤡'} <span>${esc(mtt(small?'expand':'collapse'))}</span>`; mi.title=mtt(small?'expand':'collapse'); }
  const mg=s.querySelector('[data-mt-manage]'); if(mg) mg.hidden=!mtIsHost();
  const lg=s.querySelector('.mt-lang'); if(lg) lg.hidden=!mtIsHost();
  const sc2=s.querySelector('.mt-scripts'); if(sc2) sc2.hidden=!mtIsHost(); if(!mtIsHost()&&mt.scriptOpen&&typeof mtScriptOpen==='function') mtScriptOpen(null);
  const sc=s.querySelector('[data-mt-screen]'); if(sc){const on=!!mt.screenTrack&&!mt.siteMode; sc.innerHTML=`🖥 <span>${esc(mtt(on?'stopScreen':'screen'))}</span>`; sc.classList.toggle('on',on);}
}
function mtTile(id){
  if(!mt||mt.phase!=='in') return;
  const grid=document.getElementById('mt-grid'); if(!grid) return;
  let el=grid.querySelector(`[data-mt-tile="${CSS.escape(id)}"]`);
  const me=id==='me', c=mt.pcs[id];
  if(!me&&!c) return;
  if(!el){
    el=document.createElement('div'); el.className='mt-tile'+(me?' mt-me':''); el.dataset.mtTile=id;
    el.innerHTML=`<video autoplay playsinline${me?' muted':''}></video><div class="mt-ava"><span></span></div><div class="mt-name"><span class="mt-mic"></span><b></b></div><div class="mt-conn"></div>`;
    if(me) grid.prepend(el); else grid.append(el);
    mtLayout();
  }
  const v=el.querySelector('video');
  const myTrack=mt.screenTrack||mtCamOut();
  const stream=me?(myTrack&&myTrack!==mt.camTrack?new MediaStream([myTrack]):mt.local):c.stream;
  if(me){ if(v._src!==myTrack){v.srcObject=stream; v._src=myTrack;} }
  else if(v.srcObject!==stream) v.srcObject=stream;
  if(v.play) v.play().then(()=>{ if(!me) mtSoundOk(); }).catch(()=>{ if(!me) mtSoundBlocked(); });
  const st=me?mtMyState():(mt.states[id]||{});
  const hasVideo=me?(!!mt.screenTrack||!!(mt.camTrack&&mt.camTrack.enabled)):(st.cam!==false&&!st.away&&!(mt.roles[id]||{}).away&&!(mt.show&&(mtLowNet()||st.lowNet))&&c.stream.getVideoTracks().some(t=>!t.muted&&t.readyState==='live'));
  el.classList.toggle('mt-novideo',!hasVideo);
  el.classList.toggle('mt-screen',!!st.screen);
  grid.classList.toggle('mt-has-screen',!!grid.querySelector('.mt-screen'));
  el.classList.toggle('mt-mirror',me&&!mt.screenTrack);
  el.classList.toggle('mt-fx',me&&!!mt.fxTrack&&!mt.screenTrack&&mt.fx&&mt.fx.kind.startsWith('img:'));
  const name=me?mtt('you')+(mt.shownName?' · '+mt.shownName:''):(mt.names[id]||'…');
  const ava=el.querySelector('.mt-ava span'), ph=mtPhotoOk(st.photo);
  if(ava._ph!==ph){ ava._ph=ph; ava.textContent=''; ava.classList.toggle('mt-ava-img',!!ph); if(ph){ const im=document.createElement('img'); im.alt=''; im.src=ph; im.onerror=()=>{ im.remove(); ava.classList.remove('mt-ava-img'); ava.textContent=mtInitials(me?mtt('you'):name); }; ava.append(im); } }
  if(!ph) ava.textContent=mtInitials(me?(mt.room&&'')||mtt('you'):name);
  let pb=el.querySelector('[data-mt-photo]');
  if(me&&!mt.guest){
    if(!pb){ pb=document.createElement('label'); pb.className='mt-grant mt-photo-btn'; pb.dataset.mtPhoto=''; pb.innerHTML='<input type="file" accept="image/*" hidden><span aria-hidden="true">🖼</span> <span class="mt-photo-t"></span>'; el.append(pb); }
    pb.title=mtt('photoTitle'); pb.querySelector('.mt-photo-t').textContent=mtt('photoBtn'); pb.setAttribute('aria-label',mtt('photoTitle'));
  } else if(pb) pb.remove();
  el.querySelector('.mt-name b').textContent=name;
  const role=me?{owner:!!(mt.room&&mt.room.mine),host:mtIsHost(),member:!mt.guest,present:mtCanPresent()}:(mt.roles[id]||{});
  let badge=el.querySelector('.mt-role'); if(!badge){ badge=document.createElement('span'); badge.className='mt-role'; el.querySelector('.mt-name').prepend(badge); }
  if(role.owner||role.host) badge.innerHTML='👑 <span class="mt-role-t">'+esc(mtt('organizer'))+'</span>'; else badge.textContent=role.member?(role.present?'🖥 ':'')+mtt('partnerTag'):(mtIsHost()?mtt('guestTag'):'');
  badge.classList.toggle('mt-role-p',!!role.member&&!(role.owner||role.host));
  badge.title=(role.owner||role.host)?mtt('organizer'):role.present?mtt('canPresent'):'';
  let gb=el.querySelector('[data-mt-menu]');
  if(!me&&mtIsHost()){
    if(!gb){ gb=document.createElement('button'); gb.type='button'; gb.className='mt-grant'; gb.dataset.mtMenu=id; gb.setAttribute('aria-label',mtt('manage')); gb.textContent='⋯'; el.append(gb); }
  } else if(gb) gb.remove();
  el.querySelector('.mt-mic').textContent=st.mic===false?'🔇':'';
  const miss=me?[]:[st.hasCam===false&&mtt('noCamTag'),st.hasMic===false&&mtt('noMicTag')].filter(Boolean);
  let tag=el.querySelector('.mt-miss'); if(!tag){tag=document.createElement('div'); tag.className='mt-miss'; el.append(tag);}
  const sq=me?'':{loading:'⏳ '+mtt('qLoading'),lite:'📶 '+mtt('qLite'),audio:'🔈 '+mtt('qAudio')}[st.showq];
  if(sq&&mt.show) miss.push(sq);
  if(!me&&(st.away||role.away)) miss.unshift('📱 '+mtt('awayTag'));
  tag.textContent=miss.join(' · ');
  const conn=me?'':c.pc.connectionState;
  el.querySelector('.mt-conn').textContent=['new','connecting','disconnected'].includes(conn)?mtt('connecting'):'';
}
function mtLayout(){
  const grid=document.getElementById('mt-grid'); if(!grid) return;
  grid.dataset.n=String(grid.children.length);
}
function mtBanner(t){const el=document.getElementById('mt-status'); if(el) el.textContent=t;}
function mtWaitNote(alone){const el=document.getElementById('mt-wait'); if(el) el.hidden=!alone;}

// ---- «Показать материал»: a lesson video opens on every participant's own device, the presenter controls it
function mtVideos(){
  // every lesson video that can be shown, each marked with its block: meeting day 1, day 2 (as in the Academy), modules, technical
  const p=typeof currentProgress==='function'?currentProgress():{}, next=typeof seqNext==='function'?seqNext():null;
  const locked=k=>typeof seqRuleOn==='function'&&seqRuleOn()&&typeof SEQ_ORDER!=='undefined'&&SEQ_ORDER.includes(k)&&!p[k]&&k!==next;
  const tech=typeof TECH_KEYS!=='undefined'?TECH_KEYS.map((key,i)=>({key,tech:i+1})):[];
  return [...preparatory,...modules,...tech].map(item=>{
    const url=state.videoLinks[item.key]||''; let src='';
    try{const u=new URL(url,location.href); if(u.origin===location.origin&&/^\/media\/[0-9a-f]{32}\.[a-z0-9]{2,5}$/.test(u.pathname)) src=u.pathname;}catch{}
    if(!src||item.testId) return null;
    const group=item.tech?'tech':item.key[0]==='p'?(PREP_DAYS[1].includes(item.key)?'day2':'day1'):'modules';
    const title=item.tech?`${typeof techt==='function'?techt('item'):'🛠'} ${item.tech}`:lessonName(item);
    const l=(web.lessons||{})[item.key]||{};
    return {key:item.key,src,title,group,cover:coverOf(l),min:((l.minutes)||{})[src]||0,locked:locked(item.key)};
  }).filter(Boolean);
}
// the next lesson of the same block (preparatory videos, then modules 1 … 27; tests skipped), as in the Academy
function mtNextVideo(src){
  const list=mtVideos(), cur=list.find(v=>v.src===src); if(!cur||typeof nxNext!=='function') return null;
  const next=nxNext(cur.key), nx=next?list.find(v=>v.key===next.key):null; return nx&&!nx.locked?nx:null;
}
function mtPick(){
  document.getElementById('mt-pick')?.remove();
  const list=mtVideos(), days=PREP_DAY_TX[state.lang]||PREP_DAY_TX.en;
  const el=document.createElement('div'); el.id='mt-pick'; el.className='mt-pick';
  el.innerHTML=`<div class="mt-pick-box card"><div class="mt-pick-head"><b>📺 ${esc(mtt('material'))}</b><button class="btn ghost sm" type="button" data-mt-pick-close>✕</button></div>
    <p class="small muted">${esc(mtt('pickLead'))}</p>
    ${list.length?`<div class="mt-pick-list">${['day1','day2','modules','tech'].map(g=>{ const items=list.filter(v=>v.group===g), day=g.startsWith('day'); if(!items.length) return '';
      return `<div class="mt-pick-group">${day?`<h4>${esc(days[g==='day1'?0:1])}</h4>`:g==='tech'&&typeof techt==='function'?`<h4>🛠 ${esc(techt('title'))}</h4>`:''}<div class="mt-pick-grid${day?' mt-pick-days':''}">${items.map(v=>`${v.locked?`<button type="button" class="mt-pick-item mt-pick-lock" disabled title="${esc(mtt('seqLocked').replace('{0}',mtSeqNextTitle()))}">`:`<button type="button" class="mt-pick-item" data-mt-pick-src="${esc(v.src)}" data-mt-pick-title="${esc(v.title)}">`}
      <span class="mt-pick-pic">${v.cover?`<img src="${esc(v.cover)}" alt="" loading="lazy">`:'<span class="mt-pick-ph">▶</span>'}${lessonMinHtml(v.min)}${v.locked?'<span class="mt-pick-lk" aria-hidden="true">🔒</span>':''}</span><span>${esc(v.title)}</span></button>`).join('')}</div></div>`; }).join('')}</div>`
      :`<p>${esc(mtt('noVideos'))}</p>`}</div>`;
  mtStage().append(el);
}
function mtShowStart(src,title){ document.getElementById('mt-pick')?.remove(); const old=document.getElementById('mt-show'); if(old) clearTimeout(old._tm);
  if(mt.siteDom) mtSiteStop();                         // one show at a time: the lesson video replaces «Сайт»
  mt.showNext=src; mtShowSend({src,title,t:0,playing:true}); }
async function mtShowSend(show){
  if(!mt||!mt.peer) return;
  try{ const d=await apiRaw('meet/show',{code:mt.code,peer:mt.peer,show}); mtShowApply(d.show,d.now); }catch(e){ if(e.message!=='meetGone') mtNotice(mtt('error')); }
}
function mtShowState(v){ return {src:mt.show.src,title:mt.show.title,t:v.currentTime||0,playing:!v.paused&&!v.ended&&!v._stalled,rate:v.playbackRate||1}; }
// ---- the presenter: speed for everyone (like in the Academy) and the time left until the end of the video
const MT_RATES=[1,1.12];               // «Стандартный», «Быстрый»
function mtClock(sec){ sec=Math.max(0,Math.round(sec)); const h=Math.floor(sec/3600),m=Math.floor(sec%3600/60),x=sec%60; return (h?h+':'+String(m).padStart(2,'0'):m)+':'+String(x).padStart(2,'0'); }
function mtShowTools(panel,v){
  const bar=panel.querySelector('.mt-show-tools'); if(!bar) return;
  const left=bar.querySelector('.mt-left b');
  const paint=()=>bar.querySelectorAll('[data-mt-rate]').forEach(b=>b.setAttribute('aria-pressed',String(+b.dataset.mtRate===v.playbackRate)));
  const tick=()=>{ left.textContent=isFinite(v.duration)&&v.duration?mtClock((v.duration-(v.currentTime||0))/(v.playbackRate||1)):'—'; };
  bar.addEventListener('click',e=>{ const b=e.target.closest('[data-mt-rate]'); if(!b) return; v.playbackRate=+b.dataset.mtRate; v.defaultPlaybackRate=v.playbackRate; });
  v.addEventListener('ratechange',()=>{ paint(); tick(); });
  ['timeupdate','loadedmetadata','durationchange','seeked'].forEach(ev=>v.addEventListener(ev,tick));
  paint(); tick();
}
// the guests and partners see the same «time left» as the presenter: the rest of the lesson at the presenter's speed
// (this device's own small catch-up nudges of the speed are not counted)
function mtShowLeft(panel,v){
  const b=panel.querySelector('.mt-left b'); if(!b) return;
  const tick=()=>{ const r=mt&&mt.show&&MT_RATES.includes(+mt.show.rate)?+mt.show.rate:1;
    b.textContent=isFinite(v.duration)&&v.duration?mtClock(Math.max(0,v.duration-(v.currentTime||0))/r):'—'; };
  panel._tick=tick;
  ['timeupdate','loadedmetadata','durationchange','seeked','emptied'].forEach(ev=>v.addEventListener(ev,tick));
  tick();
}
// ---- «Слабый интернет»: full video → light 480p copy → sound only, switched when the video keeps stopping to load
const MT_Q=['full','lite','audio'];
function mtSlowNet(){ const c=navigator.connection; return !!(c&&(c.saveData||/(^|-)2g|3g/.test(c.effectiveType||'')||(c.downlink&&c.downlink<1.2))); }
function mtShowSrc(show,q){ return q==='audio'?show.audio:q==='lite'?show.lite:show.src; }
function mtShowPick(show){
  // the start of the full video is already loaded ahead: it plays from there first (a weak connection steps down later if needed)
  const pre=typeof VP_DONE!=='undefined'&&(VP_DONE.get(new URL(show.src,location.href).href)||0)>=60;
  if(mt.showQ==null||pre&&mt.showQ>0&&!mt.showDown) mt.showQ=!pre&&mtSlowNet()&&show.lite?1:0;
  while(mt.showQ>0&&!mtShowSrc(show,MT_Q[mt.showQ])) mt.showQ--;
  return mtShowSrc(show,MT_Q[mt.showQ]);
}
function mtShowState2(q){ const low=mtLowNet(); if(mt.showNote!==q||mt.lowSent!==low){ mt.showNote=q; mt.lowSent=low; mtBroadcast(); mtTile('me'); for(const id of Object.keys(mt.pcs)) mtTile(id); mtCamLight(); } }
function mtShowWatch(panel,v,show){
  const now=Date.now(), q=MT_Q[mt.showQ||0];
  const box=panel.querySelector('.mt-show-q');
  if(box){ box.hidden=q==='full'; box.querySelector('span').textContent=(q==='audio'?'🔈 '+mtt('qAudioNote'):q==='lite'?'📶 '+mtt('qLiteNote'):'')+(q!=='full'?' · '+mtt('camsPaused'):''); }
  panel.classList.toggle('mt-audio-only',q==='audio');
  if(!panel._qw){ panel._qw=1;
    panel.querySelector('[data-mt-best]')?.addEventListener('click',()=>{ mt.showQ=0; mt.showUpAt=Date.now(); panel._okSince=Date.now(); panel._stall=[]; mtShowSwitch(panel,v,mt.show); });
  }
  // how long the video stood still although it should play (not paused by the presenter)
  const t=v.currentTime||0, moving=Math.abs(t-(panel._lt??-1))>0.05;
  // really waiting for data (not just a slow time update, as on iPhone); the first seconds after opening or switching
  // the video are loading time, not a sign of a weak connection
  if(!panel._grace) panel._grace=now+10000;
  const fresh=now<panel._grace;
  // a video the phone did not let start (iPhone: no tap on the page yet) stands paused — that is not a weak connection;
  // counting it stepped a guest down to «sound only» with a black screen. A real wait for data keeps it «playing».
  const stuck=show.playing&&!v.paused&&!moving&&!v.ended&&(v.readyState<3||v.seeking)&&!fresh;
  if(stuck){ panel._since=panel._since||now; } else panel._since=0;
  panel._lt=t;
  const stalled=panel._since?now-panel._since:0;
  panel._stall=(panel._stall||[]).filter(x=>now-x<45000);
  if(stalled>2000&&!panel._counted){ panel._stall.push(now); panel._counted=1; } if(!stalled) panel._counted=0;
  mtShowState2(stalled>1500?'loading':q==='full'?'':q);
  // 8 s in a row, or the third stop within 45 s: go one step lighter (when the light copies exist)
  if((stalled>8000||panel._stall.length>=3)&&mt.showQ<2&&mtShowSrc(show,MT_Q[mt.showQ+1])){
    // a step up that did not hold for a minute: wait twice as long before the next try (2 → 4 → 8 → 10 min)
    if(mt.showUpAt&&now-mt.showUpAt<60000) mt.showUpWait=Math.min(600000,(mt.showUpWait||120000)*2);
    mt.showUpAt=0; mt.showQ++; mt.showDown=true; panel._stall=[]; panel._since=0; panel._okSince=now; mtShowSwitch(panel,v,show);
    mtDiagSend('show-q',{q:MT_Q[mt.showQ],net:(navigator.connection||{}).effectiveType||''});
    return;
  }
  // the connection got better: after smooth playing (2 min, longer after failed tries) with the video loaded ahead, one step up
  if(stalled||!show.playing) panel._okSince=now; else panel._okSince=panel._okSince||now;
  if(mt.showUpAt&&now-mt.showUpAt>60000){ mt.showUpAt=0; mt.showUpWait=120000; }      // the better quality held
  let ahead=0; try{ for(let i=0;i<v.buffered.length;i++) if(v.buffered.start(i)<=t+0.5&&v.buffered.end(i)>t) ahead=v.buffered.end(i)-t; }catch{}
  if(mt.showQ>0&&now-panel._okSince>(mt.showUpWait||120000)&&ahead>=10){
    mt.showQ--; mt.showUpAt=now; panel._okSince=now; panel._stall=[]; mtShowSwitch(panel,v,show);
  }
}
function mtShowSwitch(panel,v,show){
  const src=mtShowSrc(show,MT_Q[mt.showQ||0])||show.src; if(!src||v.getAttribute('src')===src) return;
  const muted=v.muted; v.setAttribute('src',src); v.muted=muted; v.load(); panel._grace=Date.now()+15000;
  if(show.playing) v.addEventListener('loadedmetadata',()=>mtShowApply(mt.show,null),{once:true});
  mtShowState2(MT_Q[mt.showQ||0]==='full'?'':MT_Q[mt.showQ]);
}
function mtDiagSend(what,info){ try{ apiRaw('meet/diag',{what,why:JSON.stringify(info).slice(0,290),ua:navigator.userAgent.slice(0,200)}).catch(()=>{}); }catch{} }
// ---- the presenter minimized the browser: the phone pauses the video, but for the others the show goes on
function mtShowBg(v){ return !!((document.hidden||(mt&&mt.away))&&!v.ended&&(v.paused||v._stalled)); }
function mtShowResume(){
  const p=document.getElementById('mt-show'), v=p&&p.querySelector('video');
  if(!v||!mt||!mt.show||!mt.show.mine||!v._bg||document.hidden) return;
  v._bg=false;
  const s=mt.show; if(!s.playing) return;
  const rate=MT_RATES.includes(+s.rate)?+s.rate:1;
  let want=s.t+Math.max(0,Date.now()/1000+(mt.showSkew||0)-(s.at||Date.now()/1000))*rate;
  if(isFinite(v.duration)&&v.duration) want=Math.min(want,v.duration-0.1);
  try{ v.currentTime=want; }catch{}
  if(v.paused) v.play().catch(()=>{ v.muted=true; v.play().catch(()=>{});
    if(!p.querySelector('[data-mt-sound]')) p.insertAdjacentHTML('beforeend',`<button class="mt-ghost mt-sound" type="button" data-mt-sound>🔊 ${esc(mtt('soundOn'))}</button>`); });
}
document.addEventListener('visibilitychange',()=>{ if(!document.hidden) mtShowResume(); });
function mtShowApply(show,now){
  if(!mt||mt.phase!=='in') return;
  const grid=document.getElementById('mt-grid'); if(!grid) return;
  let panel=document.getElementById('mt-show');
  if(!show){ if(panel){panel.remove(); mtLayout(); grid.classList.toggle('mt-has-screen',!!grid.querySelector('.mt-screen'));} mt.show=null; mtIosShowMic(false); if(mt.showNote||mt.lowSent) mtShowState2(''); mtCamLight(); for(const id of Object.keys(mt.pcs)) mtTile(id); return; }
  const skew=(now||Date.now()/1000)-Date.now()/1000;           // server clock minus this device's clock
  mt.showSkew=skew;
  const fresh=!mt.show||mt.show.src!==show.src||mt.show.title!==show.title||!panel;
  if(!fresh&&mt.show.v===show.v&&show.mine) return;             // the presenter's own video is the source of truth
  mt.show=show;
  if(fresh){
    panel?.remove();
    panel=document.createElement('div'); panel.id='mt-show'; panel.className='mt-showpanel mt-screen';
    const nx=show.mine?mtNextVideo(show.src):null;
    panel.innerHTML=`<div class="mt-show-head"><b>📺 ${esc(show.title)}</b>${nx?`<button class="mt-ghost mt-next" type="button" data-mt-pick-src="${esc(nx.src)}" data-mt-pick-title="${esc(nx.title)}">${esc(NX_TX[state.lang]||NX_TX.en)}: <b>${esc(nx.title)}</b> →</button>`:''}<label class="mt-vol" title="${esc(mtt('volume'))}"><button type="button" class="mt-vol-ic" data-mt-vol-mute aria-label="${esc(mtt('volume'))}">🔊</button><input type="range" min="0" max="100" step="1" value="${mtVolPref()}" data-mt-vol aria-label="${esc(mtt('volume'))}"></label>${show.mine?`<button class="mt-ghost" type="button" data-mt-show-close>✕ ${esc(mtt('closeShow'))}</button>`:''}</div>
      ${show.mine?`<div class="mt-show-tools"><span class="mt-left" title="${esc(mtt('timeLeft'))}">⏳ ${esc(mtt('timeLeft'))}: <b>—</b></span><span class="mt-rates" role="group" aria-label="${esc(mtt('speed'))}"><span class="mt-rates-l">⏩ ${esc(mtt('speed'))}</span>${MT_RATES.map((r,i)=>`<button type="button" data-mt-rate="${r}" aria-pressed="false" title="${r}x">${esc(mtt('rate'+i))}</button>`).join('')}</span></div>`:`<div class="mt-show-tools mt-show-viewer"><span class="mt-left" title="${esc(mtt('timeLeft'))}">⏳ ${esc(mtt('timeLeft'))}: <b>—</b></span></div>`}
      <video playsinline preload="auto" controlsList="nodownload noplaybackrate" disablepictureinpicture oncontextmenu="return false"${show.mine?' controls':''} src="${esc(show.mine?show.src:mtShowPick(show))}"></video>
      ${show.mine?'':`<div class="mt-show-q" hidden><span></span><button type="button" class="mt-ghost" data-mt-best>⟳ ${esc(mtt('qBest'))}</button></div>`}`;
    grid.prepend(panel); mtLayout(); grid.classList.add('mt-has-screen');
    mtCamLight();
    const v=panel.querySelector('video');
    mtVolAttach(v);
    if(show.mine){
      // play / pause / seek of THIS video only: once another lesson is chosen, a late event of the old one must not bring it back
      const mySrc=show.src;
      // a pause made by the phone itself (the presenter minimized the browser to open a map, a messenger …) is not sent:
      // the others keep watching by the server's clock and the presenter's video catches up on return (mtShowResume)
      const push=()=>{ clearTimeout(panel._tm); panel._tm=setTimeout(()=>{ if(mt&&mt.show&&v.isConnected&&mt.show.src===mySrc&&(!mt.showNext||mt.showNext===mySrc)){ if(mtShowBg(v)){ v._bg=true; return; } mtShowSend(mtShowState(v)); } },v.paused&&!v.ended?700:150); };
      // the presenter's video waiting for data counts as a pause for everyone (otherwise the others ran ahead and were
      // later thrown back — the «repeats»); a reminder every 15 s keeps everyone on the same second
      ['play','pause','seeked','ended','ratechange'].forEach(ev=>v.addEventListener(ev,push));
      // the presenter's video standing still for 2 s to load is a pause for everyone; a short load is not (it made the guests
      // stop and go — the speaker «stuttered»); when it plays again everyone continues
      v.addEventListener('waiting',()=>{ clearTimeout(v._stallT); v._stallT=setTimeout(()=>{ if(!v.paused&&v.readyState<3){ v._stalled=true; push(); } },2000); });
      v.addEventListener('playing',()=>{ clearTimeout(v._stallT); if(v._stalled){ v._stalled=false; push(); } });
      v.addEventListener('pause',()=>{ clearTimeout(v._stallT); v._stalled=false; });
      const beat=setInterval(()=>{ if(!v.isConnected||!mt||!mt.show||mt.show.src!==mySrc){ clearInterval(beat); return; } if(!v.paused&&v.readyState>=3) push(); },15000);
      mtShowTools(panel,v);
      // the presenter's own lesson counts in the Academy as if watched there; when it counts, the next lesson opens
      const cur=mtVideos().find(x=>x.src===show.src);
      if(cur&&typeof lnTrackVideo==='function') lnTrackVideo(cur.key,v);
      const upd=()=>{ if(mt&&mt.show&&mt.show.src===mySrc) mtNextBtn(panel,mySrc,v.ended); };
      v.addEventListener('pl-unlocked',upd); v.addEventListener('ended',upd); v.addEventListener('play',()=>panel.querySelector('.mt-next-end')?.remove());
    } else mtShowLeft(panel,v);
  }
  const v=panel.querySelector('video');
  if(panel._tick) panel._tick();
  if(show.mine&&!fresh) return;
  const rate=MT_RATES.includes(+show.rate)?+show.rate:1;
  const want=show.t+(show.playing?Math.max(0,Date.now()/1000+skew-show.at)*rate:0);
  if(!show.mine) mtShowWatch(panel,v,show);
  if(typeof vpPreload==='function'){ if(fresh) vpCancelWarm(); const nx=mtNextVideo(show.src); if(nx) vpPreload(nx.src,180); }
  const go=()=>{
    // behind or ahead a little: catch up by playing 10% faster / slower; jump only when far off.
    // While the video is still loading, a jump would start the loading again — the cause of a black screen on a weak connection.
    const diff=want-(v.currentTime||0), loading=v.readyState<3||v.seeking, ios=mtIOS();
    // the video has ended (or the presenter stopped at its end): stay on the last picture, no more jumps
    // (a jump at the very end replayed the last words again and again on iPhone)
    const dur=v.duration;
    if(!show.playing&&isFinite(dur)&&(v.ended||want>=dur-0.5)){ if(!v.paused) v.pause(); return; }
    let r=rate;
    // iPhone: no speeding up / slowing down to catch up (Safari's sound breaks on every speed change) — a jump when 3 s off
    // resuming after a pause: start exactly where the presenter is (that part is already loaded), not 1–2 s behind
    if(show.playing&&v.paused&&Math.abs(diff)>0.4&&v.readyState>=2) try{v.currentTime=want;}catch{}
    else if(Math.abs(diff)>(show.playing?(ios?3:8):1.5)&&!(loading&&Math.abs(diff)<20)) try{v.currentTime=want;}catch{}
    else if(show.playing&&!loading&&!ios){
      // catch up gently and only when really off (start above 1.5 s, stop below 0.3 s): changing the speed every second
      // made the speaker's voice stutter, especially on iPhone
      if(Math.abs(diff)>1.5) v._catch=diff>0?1:-1; else if(Math.abs(diff)<0.3) v._catch=0;
      if(v._catch) r=rate*(v._catch>0?1.06:0.94);
    } else v._catch=0;
    if(v.playbackRate!==r){ v.playbackRate=r; v.defaultPlaybackRate=r; }
    if(show.playing&&v.paused) v.play().catch(()=>{ v.muted=true; v.play().catch(()=>{});
      if(!panel.querySelector('[data-mt-sound]')) panel.insertAdjacentHTML('beforeend',`<button class="mt-ghost mt-sound" type="button" data-mt-sound>🔊 ${esc(mtt('soundOn'))}</button>`); });
    if(!show.playing&&!v.paused) v.pause();
    mtIosShowMic(show.playing);
  };
  if(v.readyState>=1) go(); else v.addEventListener('loadedmetadata',go,{once:true});
}

// ---- camera / microphone allowed only now (after "Allow" or opening the link in Safari / Chrome)
async function mtRetryMedia(){
  mt.note='';
  const st=await mtGetMedia(); if(!mt) {st.getTracks().forEach(t=>t.stop()); return;}
  if(!st.getTracks().length){ mtNotice(mt.note); return; }
  if(mt.local) mt.local.getTracks().forEach(t=>t.stop());
  mtFxStop();
  mt.local=st; mt.micTrack=st.getAudioTracks()[0]||null; mt.camTrack=st.getVideoTracks()[0]||null;
  for(const c of Object.values(mt.pcs)) await mtAttach(c);
  if(mt.screenAudio) mtSwapVideo();                           // a tab shown with its sound: mix it with the new microphone
  mtFxRestore();
  mtDraw(); for(const id of Object.keys(mt.pcs)) mtTile(id); mtBroadcast();
  mtMicSettle();                                               // a lesson may be playing: the iPad's microphone goes off again
}

// ---- a phone may block the others' sound until the person taps the page once
function mtSoundBlocked(){
  if(document.getElementById('mt-unmute')) return;
  const b=document.createElement('button'); b.id='mt-unmute'; b.type='button'; b.className='mt-unmute'; b.textContent='🔊 '+mtt('tapSound');
  b.onclick=()=>{ mtAudioCtx(); document.querySelectorAll('#mt-grid .mt-tile:not(.mt-me) video,#mt-show video').forEach(v=>{v.muted=false; v.play().catch(()=>{});}); b.remove(); };
  mtStage().append(b);
}
function mtSoundOk(){ if(![...document.querySelectorAll('#mt-grid .mt-tile:not(.mt-me) video')].some(v=>v.paused)) document.getElementById('mt-unmute')?.remove(); }

// ---- «Фон»: blur the background or show the Academy backdrop. The person is cut out on the device itself
// (MediaPipe selfie segmentation, files served by this site); nothing leaves the device but the finished picture.
let mtSeg=null, mtSegLoading=null;
function mtCamOut(){ return mt&&mt.fxTrack&&mt.camTrack&&mt.camTrack.readyState==='live'?mt.fxTrack:mt&&mt.camTrack; }
function mtFxPref(v){ try{ if(v!==undefined) localStorage.setItem('academy:meet-bg',v); return localStorage.getItem('academy:meet-bg')||'none'; }catch{ return v||'none'; } }
async function mtSegmenter(){
  if(mtSeg) return mtSeg;
  if(!mtSegLoading) mtSegLoading=(async()=>{
    // each step names itself in the error, so a failure on some browser says where it stopped
    const step=async(name,fn)=>{ try{ return await fn(); }catch(e){ const x=new Error(name+': '+((e&&(e.name+' '+(e.message||'')))||e)); x.name='Step'; throw x; } };
    if(typeof WebAssembly!=='object') throw new Error('no WebAssembly');
    if(!HTMLCanvasElement.prototype.captureStream) throw new Error('no canvas.captureStream');
    const {FilesetResolver,ImageSegmenter}=await step('import',()=>import('/vendor/mediapipe/vision_bundle.mjs'));
    const files=await step('wasm',()=>FilesetResolver.forVisionTasks('/vendor/mediapipe/wasm'));
    const opts=d=>({baseOptions:{modelAssetPath:'/vendor/mediapipe/selfie_segmenter.tflite',delegate:d},runningMode:'VIDEO',outputCategoryMask:false,outputConfidenceMasks:true});
    mtSeg=await step('model',()=>ImageSegmenter.createFromOptions(files,opts('CPU')));
    return mtSeg;
  })();
  try{ return await mtSegLoading; }catch(e){ mtSegLoading=null; throw e; }
}
// background pictures to choose from (public/img/meetbg/), shown after «Размыть фон»; empty until the pictures are added
const MT_BG_IMAGES=['Skyline','Boardroom','Library','Glass studio','Blue hour','Walnut bookcase','Oak bookcase']
  .map((title,i)=>({src:`/img/meetbg/bg0${i+1}.jpg`,thumb:`/img/meetbg/bg0${i+1}-t.jpg`,title}));
function mtBgImage(src){ return new Promise((ok,no)=>{ const i=new Image(); i.onload=()=>ok(i); i.onerror=no; i.src=src; }); }
function mtCover(g,img,W,H){ const r=Math.max(W/img.width,H/img.height), w=img.width*r, h=img.height*r; g.drawImage(img,(W-w)/2,(H-h)/2,w,h); }
async function mtFxStart(kind){
  const cam=mt.camTrack; if(!cam) return;
  const seg=await mtSegmenter(); if(!mt||mt.camTrack!==cam) return;
  mtFxStop(true);
  const set=cam.getSettings?cam.getSettings():{}, W=set.width||640, H=set.height||480;
  const src=document.createElement('video'); src.muted=true; src.playsInline=true; src.setAttribute('playsinline','');
  src.className='mt-fx-src'; document.body.append(src);
  src.srcObject=new MediaStream([cam]); await src.play().catch(()=>{});
  const out=document.createElement('canvas'); out.width=W; out.height=H; out.className='mt-fx-src'; document.body.append(out); const o=out.getContext('2d');
  const person=document.createElement('canvas'); person.width=W; person.height=H; const pc=person.getContext('2d');
  const small=document.createElement('canvas'); small.width=Math.max(16,W>>4); small.height=Math.max(12,H>>4); const sc=small.getContext('2d');
  const maskC=document.createElement('canvas'); const mc=maskC.getContext('2d');
  // one still of the camera per tick: the outline and the picture are both taken from it, so they always match
  const still=document.createElement('canvas'); still.width=W; still.height=H; const stc=still.getContext('2d',{willReadFrequently:false});
  let back=null;
  if(kind.startsWith('img:')){ const pic=MT_BG_IMAGES.find(x=>x.src===kind.slice(4)); if(!pic) throw new Error('noPicture');
    const img=await mtBgImage(pic.src); back=document.createElement('canvas'); back.width=W; back.height=H;
    const bg=back.getContext('2d'); bg.imageSmoothingQuality='high'; mtCover(bg,img,W,H);   // sharp, as the picture itself
  }
  const fx={kind,src,out,timer:0,stopped:false};
  const frame=()=>{
    if(fx.stopped) return;
    try{ draw(); }catch(e){
      if(!fx.err){ fx.err=String((e&&(e.name+' '+(e.message||'')))||e).slice(0,300);
        try{ apiRaw('meet/diag',{what:'bg-frame',why:fx.err,ua:navigator.userAgent.slice(0,200)}).catch(()=>{}); }catch{} }
      try{ o.drawImage(src,0,0,W,H); }catch{}
    }
    fx.timer=setTimeout(frame,1000/24);
  };
  const draw=()=>{
    if(src.readyState>=2&&cam.enabled){
      let mask=null;
      stc.drawImage(src,0,0,W,H);
      const r=seg.segmentForVideo(still,performance.now()); mask=r.confidenceMasks&&r.confidenceMasks[0];
      fx.frames=(fx.frames||0)+1; if(!mask) fx.noMask=(fx.noMask||0)+1;
      if(mask){
        const mw=mask.width, mh=mask.height, f=mask.getAsFloat32Array();
        if(!fx.stat){ let sum=0,hi=0; for(let i=0;i<f.length;i+=7){ sum+=f[i]; if(f[i]>.5) hi++; } fx.stat={mw,mh,mean:+(sum/(f.length/7)).toFixed(3),person:+(hi/(f.length/7)).toFixed(3)}; }
        if(maskC.width!==mw||maskC.height!==mh){ maskC.width=mw; maskC.height=mh; fx.img=mc.createImageData(mw,mh); }
        const d=fx.img.data;
        // steady edge: each pixel follows the new frame quickly where the person really moved (big change) and
        // smoothly where the model only flickers (small change); then a narrow soft edge instead of a hard cut
        if(!fx.prev||fx.prev.length!==f.length) fx.prev=Float32Array.from(f);
        const pv=fx.prev;
        // the lower part of the frame (shoulders, dark clothes) is held a little more firmly as the person:
        // the model is least sure there, and that is where the body used to fade into the background
        const low=Math.floor(mh*.62)*mw;
        for(let i=0,j=3;i<f.length;i++,j+=4){
          let c=f[i]; if(i>=low&&c>.12) c=Math.min(1,c*1.35);
          const q=pv[i], diff=c>q?c-q:q-c, v=diff>.3?c:q+(c-q)*(.55+diff);
          pv[i]=v; d[j]=v<.38?0:v>.58?255:(v-.38)*1275;           // narrow, crisp edge
        }
        mc.putImageData(fx.img,0,0);
        try{ mask.close(); }catch{}
        if(back) o.drawImage(back,0,0,W,H);
        else { sc.drawImage(still,0,0,small.width,small.height); o.imageSmoothingEnabled=true; o.drawImage(small,0,0,W,H); }
        pc.globalCompositeOperation='copy'; pc.drawImage(maskC,0,0,W,H);
        pc.globalCompositeOperation='source-in'; pc.drawImage(still,0,0);
        o.drawImage(person,0,0);
      } else o.drawImage(still,0,0);
    } else if(!cam.enabled){ o.fillStyle='#000'; o.fillRect(0,0,W,H); }   // camera switched off: black, as without the effect
  };
  frame();
  fx.track=out.captureStream(24).getVideoTracks()[0];
  setTimeout(()=>{ if(fx.stopped) return;
    let corner='';
    try{ const t=document.createElement('canvas'); t.width=8; t.height=8; t.getContext('2d').drawImage(out,0,0,8,8); corner=[...t.getContext('2d').getImageData(0,0,1,1).data].slice(0,3).join(','); }catch(e){ corner='err '+e.name; }
    const pv=document.querySelector('.mt-me video');
    const info={pv:pv?{w:pv.videoWidth,h:pv.videoHeight,ready:pv.readyState,paused:pv.paused,t:+pv.currentTime.toFixed(1),fx:!!(pv.srcObject&&pv.srcObject.getVideoTracks()[0]===fx.track)}:null,kind,W,H,vw:src.videoWidth,vh:src.videoHeight,ready:src.readyState,paused:src.paused,frames:fx.frames||0,noMask:fx.noMask||0,stat:fx.stat||null,
      track:fx.track&&fx.track.readyState,muted:fx.track&&fx.track.muted,sending:mt&&mt.fxTrack===fx.track,corner,err:fx.err||''};
    try{ apiRaw('meet/diag',{what:'bg-stats',why:JSON.stringify(info),ua:navigator.userAgent.slice(0,200)}).catch(()=>{}); }catch{}
  },4000);
  mt.fx=fx; mt.fxTrack=fx.track;
  mtSwapVideo();
}
function mtFxStop(keep){
  if(!mt||!mt.fx) return;
  mt.fx.stopped=true; clearTimeout(mt.fx.timer);
  try{ mt.fx.track.stop(); }catch{} try{ mt.fx.src.srcObject=null; mt.fx.src.remove(); mt.fx.out.remove(); }catch{}
  mt.fx=null; mt.fxTrack=null;
  if(!keep) mtSwapVideo();
}
async function mtFxSet(kind){
  document.getElementById('mt-fxmenu')?.remove();
  mtFxPref(kind);
  if(kind==='none'){ mtFxStop(); return; }
  const note=mtNotice('⏳ '+mtt('bgLoading'),120000);
  const btn=document.querySelector('[data-mt-bg]'); if(btn) btn.classList.add('mt-busy');
  try{ await mtFxStart(kind); note.remove(); mtNotice('✓ '+(kind==='blur'?mtt('bgBlur'):mtt('bg')),1800); }
  catch(e){ note.remove(); mtFxPref('none'); mtFxStop();
    const why=String((e&&(e.message||e.name))||e||'error').slice(0,300);
    mtNotice(mtt('bgFail')+' ('+why+')',15000);
    try{ apiRaw('meet/diag',{what:'bg',why,ua:navigator.userAgent.slice(0,200)}).catch(()=>{}); }catch{} }
  finally{ if(btn) btn.classList.remove('mt-busy'); }
}
async function mtFxRestore(){ const k=mtFxPref(); if(k!=='none'&&mt&&mt.camTrack) try{ await mtFxStart(k); }catch{ mtFxPref('none'); } }
function mtFxMenu(){
  if(document.getElementById('mt-fxmenu')){ document.getElementById('mt-fxmenu').remove(); return; }
  const cur=mt.fx?mt.fx.kind:'none';
  const el=document.createElement('div'); el.id='mt-fxmenu'; el.className='mt-fxmenu'; el.setAttribute('role','menu');
  el.innerHTML=[['none','🚫',mtt('bgNone')],['blur','🌫',mtt('bgBlur')]].map(([k,ic,label])=>
    `<button type="button" role="menuitemradio" aria-checked="${k===cur}" class="${k===cur?'on':''}" data-mt-fx="${k}">${ic} ${esc(label)}</button>`).join('')
    +(MT_BG_IMAGES.length?`<div class="mt-fx-pics">${MT_BG_IMAGES.map(x=>`<button type="button" role="menuitemradio" aria-checked="${cur==='img:'+x.src}" class="mt-fx-pic${cur==='img:'+x.src?' on':''}" data-mt-fx="img:${esc(x.src)}" aria-label="${esc(x.title||'')}"><img src="${esc(x.thumb)}" alt="" loading="lazy"></button>`).join('')}</div>`:'');
  mtStage().append(el);
}

// ---- volume of the shown lesson video, per device: phones do not let a page change a video's own volume and keep
// call sound at a floor, so the video sound goes through a gain of the browser's sound engine, which they allow
function mtAudioCtx(){
  try{
    if(!mt.actx){ const C=window.AudioContext||window.webkitAudioContext; if(!C) return null; mt.actx=new C(); }
    if(mt.actx.state==='suspended') mt.actx.resume().catch(()=>{});
    return mt.actx;
  }catch{ return null; }
}
function mtVolPref(v){ try{ if(v!==undefined) localStorage.setItem('academy:meet-vol',String(v)); const x=parseInt(localStorage.getItem('academy:meet-vol')??'100',10); return isNaN(x)?100:Math.max(0,Math.min(100,x)); }catch{ return v??100; } }
const MT_VOL_BOOST=2.5;
function mtVolApply(){
  // the ear hears loudness roughly squared; up to 2.5x the video's own level (phones play a call's other sound quietly),
  // a limiter after it keeps loud parts from distorting
  const pct=mtVolPref(), g=Math.pow(pct/100,2)*MT_VOL_BOOST;
  if(mt.vol&&mt.vol.gain) mt.vol.gain.gain.value=g;
  else { const v=document.querySelector('#mt-show video'); if(v) v.volume=Math.min(1,g); }
  const ic=document.querySelector('.mt-vol-ic'); if(ic) ic.textContent=pct===0?'🔇':pct<40?'🔈':'🔊';
}
function mtVolSet(pct){ mtVolPref(pct); mtAudioCtx(); mtVolApply(); }
// iPad: while the browser keeps the microphone on, the system plays everything as a phone call and makes the lesson
// video quiet (the voices stay loud, the volume buttons do not help). So the guest's microphone pauses while the lesson plays
// and comes back when the presenter pauses or closes it.
// only the iPad: its own speaker is turned down hard while the microphone is on (to avoid echo); with headphones, and on the
// iPhone, the sound is fine
function mtIPad(){ const u=navigator.userAgent; return !/iPhone|iPod|Android/.test(u)&&(/iPad/.test(u)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1)); }
// The wish (lesson playing or not) is kept apart from what the microphone is doing now: switching a microphone on takes a
// second or two, and the next video may start meanwhile; the page may also switch it on itself (back from the background,
// «allow the microphone»). Seen live: the first video was loud and the second one quiet, so every path ends in mtMicSettle().
function mtIosShowMic(playing){
  if(!mt||mt.phase!=='in'||!mtIPad()) return;
  mt.micQuiet=!!(playing&&mt.show&&!mt.show.mine&&mt.micForce!==mt.show.src);
  if(mt.micQuiet&&mt.micSeen!==mt.show.src){                   // one line per video in the server log: was the microphone really off
    mt.micSeen=mt.show.src;
    setTimeout(()=>{ if(mt&&mt.show&&mt.micQuiet) mtDiagSend('ipad-mic',{mic:(mt.micTrack&&mt.micTrack.readyState)||'off',hold:!!mt.micHold,title:String(mt.show.title).slice(0,40)}); },8000);
  }
  return mtMicSettle();
}
function mtMicOff(){                                            // really off, so that the iPad leaves the «phone call» sound
  const live=((mt.local&&mt.local.getAudioTracks())||[]).filter(t=>t.readyState==='live');
  if(mt.micTrack&&mt.micTrack.readyState==='live'&&!live.includes(mt.micTrack)) live.push(mt.micTrack);
  if(!live.length) return false;
  if(!mt.micHold) mt.micHold={on:!!(mt.micTrack&&mt.micTrack.enabled)};
  for(const t of live){ try{ t.stop(); mt.local.removeTrack(t); }catch{} }
  mt.micTrack=null; mtSwapVideo(); mtCtl(); mtBroadcast();
  return true;
}
async function mtMicSettle(){
  if(!mt||mt.phase!=='in'||!mtIPad()||mt.micBusy) return;       // the one that is busy checks the wish again when it is done
  if(mt.micQuiet){ if(mtMicOff()) mtNotice('🎙 '+mtt('micShowOff'),6000); return; }
  if(!mt.micHold) return;
  if(mt.micTrack&&mt.micTrack.readyState==='live'){ mt.micHold=null; return; }    // switched on by another way already
  const me=mt; me.micBusy=true;
  let got=null;
  try{ got=(await mtAskMedia({audio:{echoCancellation:true,noiseSuppression:true,autoGainControl:true}},10000)).getAudioTracks()[0]||null; }catch{}
  me.micBusy=false;
  if(mt!==me||!me.local||me.phase!=='in'){ got&&got.stop(); return; }
  if(me.micQuiet){ got&&got.stop(); return mtMicSettle(); }      // the next video has started in the meantime
  if(got){ got.enabled=me.micHold?me.micHold.on:true; me.micTrack=got; me.local.addTrack(got); me.micHold=null; mtSwapVideo(); mtCtl(); mtBroadcast(); }
}
function mtVolAttach(v){
  mt.vol=null;
  // iPhone / iPad: the lesson sound plays straight from the video. Through the sound engine Safari made it quiet during a call
  // and repeated the last words when the video stopped; the volume there is set with the phone's buttons
  if(mtIOS()){ const l=document.querySelector('#mt-show .mt-vol'); if(l) l.outerHTML=`<span class="mt-vol-hint">🔊 ${esc(mtt('volHint'))}</span>`; v.volume=1; return; }
  const ctx=mtAudioCtx();
  if(ctx){ try{ const src=ctx.createMediaElementSource(v), gain=ctx.createGain(), lim=ctx.createDynamicsCompressor();
    lim.threshold.value=-3; lim.knee.value=0; lim.ratio.value=20; lim.attack.value=0.003; lim.release.value=0.15;
    src.connect(gain); gain.connect(lim); lim.connect(ctx.destination); mt.vol={src,gain}; }catch{} }
  mtVolApply();
  setTimeout(()=>{ if(mt&&mt.actx&&mt.actx.state!=='running') mtSoundBlocked(); },800);   // the phone kept the sound engine asleep: one tap wakes it
}
document.addEventListener('input',e=>{ if(e.target&&e.target.matches&&e.target.matches('[data-mt-vol]')) mtVolSet(+e.target.value); });

// ---- who may show the screen and lesson videos: the organiser (the link's owner), and those it allowed
function mtCanPresent(){ return !!(mt&&((mt.room&&mt.room.mine)||(mt.me&&mt.me.present))); }
function mtIsHost(){ return !!(mt&&((mt.room&&mt.room.mine)||(mt.me&&mt.me.host))); }

// ---- organiser powers: a menu per participant, one for everyone, commands and «please turn on» requests
function mtMenuAt(anchor,items){
  document.getElementById('mt-pmenu')?.remove();
  const el=document.createElement('div'); el.id='mt-pmenu'; el.className='mt-fxmenu mt-pmenu'; el.setAttribute('role','menu');
  el.innerHTML=items.map(([act,target,label])=>`<button type="button" role="menuitem" data-mt-do="${act}" data-mt-target="${esc(target)}">${esc(label)}</button>`).join('');
  mtStage().append(el);
  const r=anchor.getBoundingClientRect(), w=el.offsetWidth, h=el.offsetHeight;
  el.style.left=Math.max(8,Math.min(innerWidth-w-8,r.right-w))+'px'; el.style.top=Math.max(8,r.top-h-6)+'px'; el.style.bottom='auto'; el.style.transform='none';
}
function mtPeerMenu(id,anchor){
  const role=mt.roles[id]||{}, st=mt.states[id]||{}, owner=!!(mt.room&&mt.room.mine), items=[];
  const canOff=owner||!role.owner;                               // an appointed organiser leaves the owner alone
  if(canOff&&st.mic!==false&&st.hasMic!==false) items.push(['mute',id,'🔇 '+mtt('muteMic')]); else items.push(['askmic',id,'🎙 '+mtt('askMic')]);
  if(canOff&&st.cam!==false&&st.hasCam!==false) items.push(['camoff',id,'🚫 '+mtt('camOff')]); else items.push(['askcam',id,'📷 '+mtt('askCam')]);
  items.push(['askboth',id,'🙋 '+mtt('askBoth')]);
  if(role.member&&!role.host) items.push([role.present?'unpresent':'present',id,role.present?'✕ '+mtt('revoke'):'🖥 '+mtt('grant')]);
  if(role.member&&!role.owner) items.push([role.host?'unhost':'host',id,role.host?'✕ '+mtt('unHost'):'👑 '+mtt('makeHost')]);
  if(owner||!role.owner) items.push(['kick',id,'🚪 '+mtt('kickBtn')]);   // a guest, a partner, or this organiser's own extra window
  mtMenuAt(anchor,items);
}
function mtManageMenu(anchor){
  mtMenuAt(anchor,[['mute','all','🔇 '+mtt('muteAll')],['camoff','all','🚫 '+mtt('camAll')],['askboth','all','🙋 '+mtt('askAll')]]);
}
async function mtDo(act,target){
  if(act==='kick'){
    if(!await siteDialog({text:mtt('kickAsk',mt.names[target]||'…'),ok:mtt('kickBtn'),cancel:mtt('cancel'),danger:true})) return;
    try{ const x=await apiRaw('meet/kick',{code:mt.code,peer:mt.peer,target}); if(!mt) return;
         mtClosePc(target); for(const p of x.peers) mt.roles[p.peer]=p; mtNotice('✓ '+mtt('kickedOk'),2500); }
    catch(e){ mtNotice(mtt('error')); }
    return;
  }
  try{
    if(['mute','camoff','askmic','askcam','askboth'].includes(act)){
      const x=await apiRaw('meet/cmd',{code:mt.code,peer:mt.peer,target,action:act}); mtNotice('✓ '+mtt('sent'),1600); return x; }
    const x=act==='present'||act==='unpresent'
      ? await apiRaw('meet/grant',{code:mt.code,peer:mt.peer,target,on:act==='present'})
      : await apiRaw('meet/cohost',{code:mt.code,peer:mt.peer,target,on:act==='host'});
    for(const p of x.peers) mt.roles[p.peer]=p; mtTile(target);
  }catch(e){ mtNotice(mtt('error')); }
}
function mtCommand(action){
  if(!mt||mt.phase!=='in') return;
  if(action==='mute'){ if(mt.micTrack&&mt.micTrack.enabled){ mt.micTrack.enabled=false; mtCtl(); mtTile('me'); mtBroadcast(); } mtNotice('🔇 '+mtt('mutedBy'),3500); return; }
  if(action==='camoff'){ if(mt.camTrack&&mt.camTrack.enabled){ mt.camTrack.enabled=false; mtCtl(); mtTile('me'); mtBroadcast(); } mtNotice('🚫 '+mtt('camOffBy'),3500); return; }
  const kind=action==='askmic'?'mic':action==='askcam'?'cam':'both';
  // already on: nothing to ask
  if((kind==='mic'||kind==='both')&&mt.micTrack&&mt.micTrack.enabled&&(kind==='mic'||(mt.camTrack&&mt.camTrack.enabled))) return;
  if(kind==='cam'&&mt.camTrack&&mt.camTrack.enabled) return;
  document.getElementById('mt-ask')?.remove();
  const el=document.createElement('div'); el.id='mt-ask'; el.className='mt-pick';
  el.innerHTML=`<div class="mt-pick-box card mt-ask-box"><span class="mt-room-ic big">${kind==='mic'?'🎙':kind==='cam'?'📷':'🎙📷'}</span>
    <h3>${esc(mtt(kind==='mic'?'reqMic':kind==='cam'?'reqCam':'reqBoth'))}</h3>
    <div class="mt-pre-btns"><button class="btn" type="button" data-mt-ask="${kind}">✓ ${esc(mtt('turnOn'))}</button><button class="btn ghost" type="button" data-mt-ask="no">${esc(mtt('notNow'))}</button></div></div>`;
  mtStage().append(el);
}
async function mtTurnOn(kind){
  const wantMic=kind!=='cam', wantCam=kind!=='mic';
  // no access yet (the browser never allowed it): ask the browser again — this tap counts as the person's consent
  if((wantMic&&!mt.micTrack)||(wantCam&&!mt.camTrack)) await mtRetryMedia();
  if(wantMic&&mt.micTrack) mt.micTrack.enabled=true;
  else if(wantMic&&mt.micHold) mt.micHold.on=true;             // it comes on by itself when the lesson stops
  if(wantCam&&mt.camTrack) mt.camTrack.enabled=true;
  mtCtl(); mtTile('me'); mtBroadcast();
}

// ---- controls
// The microphone button always works: the iPad's lesson pause gives way to the person, a missing microphone is asked for again
async function mtMicWake(){
  if(!mt||mt.phase!=='in'||mt.micBusy) return;
  if(mt.micHold||mt.micQuiet){                                  // iPad, lesson playing: this video plays on with the microphone on
    mt.micForce=(mt.show&&mt.show.src)||''; mt.micQuiet=false;
    if(!mt.micHold) mt.micHold={on:true}; mt.micHold.on=true;
    return mtMicSettle();
  }
  const me=mt; me.micBusy=true; let got=null, err='';
  try{ got=(await mtAskMedia({audio:{echoCancellation:true,noiseSuppression:true,autoGainControl:true}},10000)).getAudioTracks()[0]||null; }catch(e){ err=(e&&e.name)||'Error'; }
  me.micBusy=false;
  if(mt!==me||!me.local||me.phase!=='in'){ got&&got.stop(); return; }
  if(!got){ mtDiag('mic',err); mtNotice('🎙 '+mtt(err==='TimeoutError'?'micTimeout':err==='NotAllowedError'||err==='SecurityError'?'micDenied':err==='NotReadableError'||err==='AbortError'?'micInUse':'micMissing'),12000); mtCtl(); return; }
  if(me.micTrack&&me.micTrack.readyState==='live'){ got.stop(); me.micTrack.enabled=true; }
  else { got.enabled=true; me.micTrack=got; me.local.addTrack(got); me.mic=true; }
  if(me.show&&!me.show.mine) me.micForce=me.show.src;          // a lesson now: keep it on till the video changes
  mtSwapVideo(); mtCtl(); mtTile('me'); mtBroadcast();
}
function mtToggle(kind){
  if(kind==='mic'&&!(mt.micTrack&&mt.micTrack.readyState==='live')) return mtMicWake();
  const t=kind==='mic'?mt.micTrack:mt.camTrack; if(!t) return;
  t.enabled=!t.enabled; mtCtl(); mtTile('me'); mtBroadcast();
}
async function mtScreen(){
  if(mt.siteMode) return mtSiteStop();
  if(mt.screenTrack){ mt.screenTrack.onended=null; mt.screenTrack.stop(); mt.screenTrack=null; }
  else{
    mtNotice(mtt('screenTip'));
    let st; try{st=await navigator.mediaDevices.getDisplayMedia({video:{frameRate:{ideal:30,max:30}},audio:true});}catch{return;}
    if(!mt) {st.getTracks().forEach(t=>t.stop()); return;}
    mt.screenTrack=st.getVideoTracks()[0]; mt.screenAudio=st.getAudioTracks()[0]||null;
    // a tab shared with its sound is almost always a video: smooth motion first; a silent screen (slides, the site): sharp text
    try{mt.screenTrack.contentHint=mt.screenAudio?'motion':'detail';}catch{}
    mt.screenTrack.onended=()=>{ if(mt&&mt.screenTrack){mt.screenTrack=null; mtSwapVideo();} };
  }
  mtSwapVideo();
}
// ---- «Сайт»: show this very tab (the cabinet) without leaving the meeting; the meeting becomes a small window in the
// corner, and the presenter walks through the site while everyone sees it. Desktop Chrome / Edge only.
const MT_SITE_OK=/Chrome\/|Edg\//.test(navigator.userAgent)&&!/OPR\/|Firefox/.test(navigator.userAgent);
async function mtSite(){
  if(mt.siteMode) return mtSiteStop();
  if(!(mtShareOk()&&MT_SITE_OK)) return mtSiteDomStart();   // phone / tablet: the page goes out as HTML, not as video
  if(mt.screenTrack) await mtScreen();                      // an ordinary screen share stops first
  mtNotice(mtt('siteTip'),5000);
  let st;
  try{ st=await navigator.mediaDevices.getDisplayMedia({video:{frameRate:{ideal:15}},audio:false,preferCurrentTab:true,selfBrowserSurface:'include',surfaceSwitching:'exclude',monitorTypeSurfaces:'exclude'}); }
  catch{ return; }
  if(!mt){ st.getTracks().forEach(t=>t.stop()); return; }
  const tr=st.getVideoTracks()[0];
  document.body.classList.add('mt-site');
  // newer Chrome: only the cabinet goes out, without the small meeting window over it
  try{ const app=document.getElementById('app'); if(app&&window.RestrictionTarget&&tr.restrictTo) await tr.restrictTo(await RestrictionTarget.fromElement(app)); }catch{}
  try{ tr.contentHint='detail'; }catch{}
  mt.screenTrack=tr; mt.screenAudio=null; mt.siteMode=true;
  tr.onended=()=>{ if(mt&&mt.screenTrack===tr){ mt.screenTrack=null; mtSiteEnd(); mtSwapVideo(); } };
  mtSiteMini(true); mtSwapVideo();
  mtNotice('✓ '+mtt('siteOn'),4000);
}
function mtSiteStop(){
  if(mt.siteDom) mtSiteDomStop();
  if(mt.screenTrack){ mt.screenTrack.onended=null; mt.screenTrack.stop(); mt.screenTrack=null; }
  mtSiteEnd(); mtSwapVideo();
}
function mtSiteEnd(){ mt.siteMode=false; document.body.classList.remove('mt-site'); mtSiteMini(false); }
function mtSiteMini(on){
  const s=mtStage(); s.classList.toggle('mt-mini',!!on); s.setAttribute('aria-modal',on?'false':'true');
  if(!on){ s.classList.remove('mt-tiny'); s.style.left=s.style.top=s.style.right=s.style.bottom=''; } else mtMiniPlace(s);
  document.body.classList.toggle('mt-on',!on);
  mtCtl();
}

// ---- The small meeting window covers half of a phone screen while the partner shows the cabinet. It is dragged by
// finger (by its top strip or the videos) to any place, or folded into a round badge that opens again with a tap; the
// videos keep playing while folded, so the sound goes on. The place is kept for the rest of the meeting.
function mtMiniPlace(s,x,y){
  if(x===undefined){ try{ const p=JSON.parse(sessionStorage.getItem('mtMiniPos')||'null'); if(p){x=p.x;y=p.y;} }catch(e){} }
  if(x===undefined){ s.style.left=s.style.top=s.style.right=s.style.bottom=''; return; }
  const r=s.getBoundingClientRect(), W=window.innerWidth, H=window.innerHeight;
  x=Math.max(4,Math.min(W-r.width-4,x)); y=Math.max(4,Math.min(H-r.height-4,y));
  s.style.right=s.style.bottom='auto'; s.style.left=x+'px'; s.style.top=y+'px';
  return {x,y};
}
function mtMiniTiny(on){
  const s=mtStage(); if(!s.classList.contains('mt-mini')) return;
  const r=s.getBoundingClientRect();
  s.classList.toggle('mt-tiny',!!on);
  const b=s.querySelector('[data-mt-bubble] b'); if(b) b.textContent=String(document.querySelectorAll('#mt-grid .mt-tile').length||'');
  if(s.style.left){ const n=s.getBoundingClientRect(); mtMiniPlace(s, on?r.right-n.width:r.left, on?r.top:Math.min(r.top,window.innerHeight-n.height-4)); }
  mtPlayAll();
}
function mtPlayAll(){ document.querySelectorAll('#mt-grid video').forEach(v=>{ if(v.paused&&v.srcObject) v.play().catch(()=>{}); }); }
document.addEventListener('pointerdown',e=>{
  const s=document.getElementById('mt-stage');
  if(!s||!s.classList.contains('mt-mini')||!s.contains(e.target)) return;
  if(e.target.closest('button:not([data-mt-bubble]),input,select,textarea,a')) return;
  if(!e.target.closest('[data-mt-grip],[data-mt-bubble],#mt-grid')) return;
  const r=s.getBoundingClientRect(), dx=e.clientX-r.left, dy=e.clientY-r.top, x0=e.clientX, y0=e.clientY;
  let moved=false, pos=null;
  const mv=ev=>{
    if(!moved&&Math.hypot(ev.clientX-x0,ev.clientY-y0)<8) return;
    moved=true; s.classList.add('mt-dragging'); pos=mtMiniPlace(s,ev.clientX-dx,ev.clientY-dy); ev.preventDefault();
  };
  const up=()=>{
    document.removeEventListener('pointermove',mv); document.removeEventListener('pointerup',up); document.removeEventListener('pointercancel',up);
    s.classList.remove('mt-dragging');
    if(moved){ s._dragAt=Date.now(); if(pos) try{ sessionStorage.setItem('mtMiniPos',JSON.stringify(pos)); }catch(e){} }
  };
  document.addEventListener('pointermove',mv,{passive:false}); document.addEventListener('pointerup',up); document.addEventListener('pointercancel',up);
},true);
window.addEventListener('resize',()=>{ const s=document.getElementById('mt-stage'); if(s&&s.classList.contains('mt-mini')&&s.style.left) mtMiniPlace(s,parseFloat(s.style.left),parseFloat(s.style.top)); });

// ---- «Сайт» from a phone / tablet. Their browsers cannot send the screen: the presenter's cabinet page goes out as
// HTML (what #app shows, the typed values, charts as pictures) with the window size and scroll position; the others
// draw it read-only in a frame with the same styles, scaled to their screen. A phone presenter sees their own
// cabinet and the small meeting window, the same as «Сайт» on a computer.
function mtSiteDomStart(){
  mt.siteMode=true; mt.siteDom=true; mt.siteSent=null; mt.siteDirty=true;
  document.body.classList.add('mt-site');
  const app=document.getElementById('app');
  try{ mt.siteObs=new MutationObserver(()=>{ mt.siteDirty=true; }); if(app) mt.siteObs.observe(app,{subtree:true,childList:true,attributes:true,characterData:true}); }catch{}
  mt.siteOnInput=()=>{ mt.siteDirty=true; };
  mt.siteOnScroll=()=>{ if(!mt||!mt.siteDom) return; clearTimeout(mt.siteScrollT); mt.siteScrollT=setTimeout(mtSiteTick,200); };
  document.addEventListener('input',mt.siteOnInput,true); document.addEventListener('change',mt.siteOnInput,true);
  window.addEventListener('scroll',mt.siteOnScroll,{passive:true}); window.addEventListener('resize',mt.siteOnInput);
  mt.siteTimer=setInterval(mtSiteTick,700);
  mtSiteMini(true); mtSiteTick();
  mtNotice('✓ '+mtt('siteOn'),4000);
}
function mtSiteDomStop(quiet){
  clearInterval(mt.siteTimer); clearTimeout(mt.siteScrollT);
  try{ mt.siteObs&&mt.siteObs.disconnect(); }catch{}
  document.removeEventListener('input',mt.siteOnInput,true); document.removeEventListener('change',mt.siteOnInput,true);
  window.removeEventListener('scroll',mt.siteOnScroll); window.removeEventListener('resize',mt.siteOnInput);
  mt.siteDom=false; mt.siteObs=null;
  if(mt.peer) apiRaw('meet/site',{code:mt.code,peer:mt.peer,site:null}).catch(()=>{});
}
function mtSiteSnap(){
  const app=document.getElementById('app'); if(!app) return '';
  const c=app.cloneNode(true);
  const src=app.querySelectorAll('input,textarea,select'), dst=c.querySelectorAll('input,textarea,select');
  src.forEach((e,i)=>{ const d=dst[i]; if(!d) return;
    if(e.type==='password'||e.type==='file'){ d.removeAttribute('value'); return; }
    if(e.tagName==='TEXTAREA') d.textContent=e.value;
    else if(e.tagName==='SELECT') [...d.options].forEach((o,j)=>{ if(j===e.selectedIndex) o.setAttribute('selected',''); else o.removeAttribute('selected'); });
    else if(e.type==='checkbox'||e.type==='radio'){ if(e.checked) d.setAttribute('checked',''); else d.removeAttribute('checked'); }
    else d.setAttribute('value',e.value); });
  const cs=app.querySelectorAll('canvas'), cd=c.querySelectorAll('canvas');
  cs.forEach((e,i)=>{ const d=cd[i]; if(!d) return; const im=document.createElement('img');
    try{ im.src=e.toDataURL('image/png'); }catch{}
    im.className=e.className; im.setAttribute('style',(e.getAttribute('style')||'')+';width:'+e.clientWidth+'px;height:'+e.clientHeight+'px'); d.replaceWith(im); });
  c.querySelectorAll('script,iframe,object,embed,audio,template').forEach(e=>e.remove());
  c.querySelectorAll('video').forEach(v=>{ v.removeAttribute('src'); v.removeAttribute('autoplay'); v.querySelectorAll('source').forEach(x=>x.remove()); });
  c.querySelectorAll('*').forEach(e=>{ for(const a of [...e.attributes]) if(/^on/i.test(a.name)||/^\s*(javascript|data:text\/html)/i.test(a.value)&&/^(href|src|action|formaction|xlink:href)$/i.test(a.name)) e.removeAttribute(a.name); });
  return c.outerHTML;
}
async function mtSiteTick(){
  if(!mt||!mt.siteDom||mt.siteBusy||document.hidden||mt.away) return;
  const pos={w:Math.round(innerWidth),h:Math.round(innerHeight),y:Math.round(scrollY)};
  const body={code:mt.code,peer:mt.peer,site:pos};
  let html=null;
  // the whole page at most every 1.5 s (a phone on mobile data); the scroll position goes at once
  if((mt.siteDirty&&Date.now()-(mt.siteHtmlAt||0)>1500)||!mt.siteSent){ mt.siteDirty=false; html=mtSiteSnap(); if(!mt.siteSent||html!==mt.siteSent.html){ body.site.html=html; body.site.bc=(document.body.className||'').split(/\s+/).filter(x=>x&&!/^mt-/.test(x)&&/^[A-Za-z0-9_-]+$/.test(x)).join(' ').slice(0,300); } else html=null; }
  const last=mt.siteSent;
  if(!html&&last&&last.w===pos.w&&last.h===pos.h&&last.y===pos.y) return;
  mt.siteBusy=true;
  if(html) mt.siteHtmlAt=Date.now();
  try{ await apiRaw('meet/site',body,null,null,15000); if(mt&&mt.siteDom) mt.siteSent={...pos,html:html!=null?html:(last&&last.html)}; }
  catch(e){
    if(!mt||!mt.siteDom) return;
    if(e.message==='restricted') return mtSiteStop();
    if(e.message==='siteGone'){ if(mt.siteOther||mt.show) return mtSiteStop(); mt.siteSent=null; mt.siteDirty=true; return; }
    if(html) mt.siteDirty=true;
    if(!mt.siteErrAt||Date.now()-mt.siteErrAt>60000){ mt.siteErrAt=Date.now(); mtDiagSend('site-err',{m:e.message,kb:html?Math.round(html.length/1024):0}); if(e.message==='badForm') mtNotice(mtt('error')); }
  }
  finally{ if(mt) mt.siteBusy=false; }
}
function mtSiteApply(site){
  mt.siteOther=!!(site&&!site.mine);
  if(mt.siteDom&&mt.siteOther) mtSiteStop();             // another presenter started «Сайт» or a lesson video: theirs now
  if(!site||site.mine){ if(mt.siteView) mtSiteViewEnd(); return; }
  let v=mt.siteView;
  if(!v){
    const o=document.createElement('div'); o.id='mt-siteview';
    const f=document.createElement('iframe'); f.setAttribute('sandbox','allow-same-origin'); f.setAttribute('tabindex','-1'); f.setAttribute('aria-hidden','true'); f.title='site'; f.style.pointerEvents='none';
    const css=[...document.querySelectorAll('head style,head link[rel="stylesheet"]')].map(e=>e.outerHTML).join('');
    v=mt.siteView={o,f,hv:0,ready:false,pending:null};
    f.onload=()=>{ v.ready=true; if(v.pending){ mtSitePaint(v,v.pending); v.pending=null; } };
    f.srcdoc=`<!doctype html><html lang="${esc(state.lang||'ru')}"><head><meta charset="utf-8"><base href="${esc(location.origin)}/">${css}<style>html,body{overflow:hidden!important;scrollbar-width:none}html::-webkit-scrollbar{display:none}<\/style><\/head><body><\/body><\/html>`;
    o.append(f); document.body.append(o);
    v.onResize=()=>mtSiteFit(); window.addEventListener('resize',v.onResize);
    mtSiteMini(true);
  }
  v.w=site.w; v.h=site.h; v.y=site.y; mtSiteFit();
  if(site.hv!==v.hv&&!v.loading){
    v.loading=true;
    apiRaw('meet/sitepage',{code:mt.code,peer:mt.peer,guestKey:mt.guestKey||undefined},null,null,20000)
      .then(d=>{ v.loading=false; if(!mt||mt.siteView!==v) return; v.hv=d.hv; if(v.ready) mtSitePaint(v,d); else v.pending=d; })
      .catch(()=>{ v.loading=false; });
  } else mtSiteScroll(v);
}
function mtSitePaint(v,d){
  const doc=v.f.contentDocument; if(!doc||!doc.body) return;
  doc.body.className=d.bc||''; doc.body.innerHTML=d.html||'';
  mtSiteScroll(v); setTimeout(()=>mtSiteScroll(v),400);
  if(!v.logged){ v.logged=true; try{ mtDiagSend('site-view',{kb:Math.round((d.html||'').length/1024),w:v.w,h:v.h}); }catch{} }
}
function mtSiteScroll(v){ try{ v.f.contentWindow.scrollTo({top:v.y||0,left:0,behavior:'instant'}); }catch{} }   // the page's smooth scrolling would lag behind
function mtSiteFit(){
  const v=mt&&mt.siteView; if(!v||!v.w) return;
  const W=innerWidth, H=innerHeight, k=Math.min(W/v.w,H/v.h);
  v.f.style.width=v.w+'px'; v.f.style.height=v.h+'px';
  v.f.style.transform=`translate(${Math.round((W-v.w*k)/2)}px,${Math.round((H-v.h*k)/2)}px) scale(${k})`;
}
function mtSiteViewEnd(quiet){
  const v=mt&&mt.siteView; if(!v) return;
  window.removeEventListener('resize',v.onResize); v.o.remove(); mt.siteView=null;
  if(!quiet&&!mt.siteMode) mtSiteMini(false);
}

function mtMixAudio(){
  // while a tab is shown with its sound, the others hear the microphone and the tab together in one track
  if(mt.mix){ try{mt.mix.ctx.close();}catch{} mt.mix=null; }
  if(!mt.screenTrack&&mt.screenAudio){ mt.screenAudio.stop(); mt.screenAudio=null; }
  if(!mt.screenAudio) return mt.micTrack;
  const ctx=new (window.AudioContext||window.webkitAudioContext)(), dest=ctx.createMediaStreamDestination();
  ctx.createMediaStreamSource(new MediaStream([mt.screenAudio])).connect(dest);
  if(mt.micTrack) ctx.createMediaStreamSource(new MediaStream([mt.micTrack])).connect(dest);
  mt.mix={ctx,track:dest.stream.getAudioTracks()[0]};
  return mt.mix.track;
}
// ---- while a lesson video is shown, the cameras go out small (about 240p, 150 kbit/s): the connection is left for the video.
// The shared screen is never made smaller.
function mtLowNet(){ return !!(mt&&mt.show&&mt.showQ>0); }
function mtCamLight(){
  if(!mt) return;
  const on=!!mt.show;
  // weak connection during a lesson video: no camera pictures between this person and the others (sound stays)
  for(const c of Object.values(mt.pcs)){
    const pause=on&&(mtLowNet()||!!(mt.states[c.id]||{}).lowNet);
    for(const t of c.pc.getTransceivers()){
      if((t.receiver.track&&t.receiver.track.kind)!=='video') continue;
      const cur=t.sender.track;
      if(pause&&cur&&cur!==mt.screenTrack){ c.camPaused=true; t.sender.replaceTrack(null).catch(()=>{}); }
      else if(!pause&&c.camPaused){ c.camPaused=false; t.sender.replaceTrack(mt.screenTrack||mtCamOut()||null).catch(()=>{}); }
    }
  }
  for(const c of Object.values(mt.pcs)) for(const t of c.pc.getTransceivers()){
    const snd=t.sender, tr=snd&&snd.track; if(!tr||tr.kind!=='video'||!snd.getParameters||!snd.setParameters) continue;
    const light=on&&tr!==mt.screenTrack;
    try{
      const p=snd.getParameters(); if(!p.encodings||!p.encodings.length) continue;   // not negotiated yet: done again later
      const e=p.encodings[0], h=(tr.getSettings&&tr.getSettings().height)||720;
      const want=light?{b:150000,s:Math.max(1,h/240)}:{b:0,s:1};
      if((e.maxBitrate||0)===want.b&&(e.scaleResolutionDownBy||1)===want.s) continue;
      if(want.b) e.maxBitrate=want.b; else delete e.maxBitrate;
      e.scaleResolutionDownBy=want.s;
      snd.setParameters(p).catch(()=>{});
    }catch{}
  }
}
function mtSwapVideo(){
  const track=mt.screenTrack||mtCamOut()||null, audio=mtMixAudio();
  for(const c of Object.values(mt.pcs)){
    for(const t of c.pc.getTransceivers()){
      const k=t.receiver.track&&t.receiver.track.kind;
      if(k==='video') t.sender.replaceTrack(track).catch(()=>{});
      if(k==='audio') t.sender.replaceTrack(audio||null).catch(()=>{});
    }
  }
  setTimeout(mtCamLight,300);
  mtCtl(); mtTile('me'); mtBroadcast();
}
function mtStop(){
  if(!mt) return;
  clearTimeout(mt.timer); clearInterval(mt.rtcTimer); clearInterval(mt.camTimer);
  if(mt.siteDom) mtSiteDomStop(true); mtSiteViewEnd(true);
  for(const c of Object.values(mt.pcs)) try{c.pc.close();}catch{}
  mt.pcs={};
  if(mt.local) mt.local.getTracks().forEach(t=>t.stop());
  if(mt.screenTrack) mt.screenTrack.stop();
  if(mt.screenAudio) mt.screenAudio.stop();
  mtFxStop();
  if(mt.mix) try{mt.mix.ctx.close();}catch{}
  mt.show=null; try{ mt.actx&&mt.actx.close(); }catch{} mt.actx=null; mt.vol=null;
  if(mt.peer) mtLeaveCall(mt.code,mt.peer,mt.guestKey);
  mt.peer=null; mt.phase='done';
}
function mtLeaveCall(code,peer,guestKey){
  const h={Accept:'application/json','Content-Type':'application/json'}; const key=deviceKey(activeMember()); if(key) h.Authorization='Bearer '+key;
  try{fetch('/api/academy/meet/leave',{method:'POST',credentials:'same-origin',keepalive:true,headers:h,body:JSON.stringify({code,peer,guestKey:guestKey||undefined})}).catch(()=>{});}catch{}
}
function mtLeave(silent){
  mtStop(); mt=null;
  const s=document.getElementById('mt-stage'); if(s){s.hidden=true; s.innerHTML=''; s.classList.remove('mt-mini','mt-tiny'); s.style.left=s.style.top=s.style.right=s.style.bottom=''; try{ sessionStorage.removeItem('mtMiniPos'); }catch(e){} }
  document.body.classList.remove('mt-on','mt-site');
  if(new URLSearchParams(location.hash.slice(1)).has('meet')) history.replaceState(null,'',location.pathname+location.search);
  if(!silent){ mtData=null; if(state.active==='meet'&&!mtIsGuest()) render(); }
}
// a #meet=CODE link opens the meeting once the cabinet is open (signed in)
let mtHashSeen='';
function meetHash(){
  if(!online||!web.ready) return;
  const code=mtCodeFrom(new URLSearchParams(location.hash.slice(1)).get('meet')||'');
  if(!code||code===mtHashSeen) return;
  mtHashSeen=code;
  if(!mtIsGuest()&&state.active!=='meet'){state.active='meet'; save();}
  setTimeout(()=>mtOpen(code),0);
}
// a candidate without a cabinet: no login screen, only the meeting (render() calls this before the sign-in gate)
let mtLangSet=false;
function meetGuest(){
  if(!online||!web.ready||!mtIsGuest()) return false;
  if(!new URLSearchParams(location.hash.slice(1)).has('meet')&&!(mt&&mt.guest)) return false;
  const lang=(typeof browserLang!=='undefined'&&browserLang)||new URLSearchParams(location.hash.slice(1)).get('lang');   // the phone's own language first (see the entry language)
  if(lang&&MEET_TX[lang]&&state.lang!==lang&&!mtLangSet){ mtLangSet=true; state.lang=lang; save(); }
  document.getElementById('overlay').innerHTML='';
  registerShell(`<h1>🎥 ${esc(mtt('title'))}</h1><p class="muted">${esc(mtt('guestLead'))}</p>`);
  meetHash();
  return true;
}
// a click outside an open meeting menu closes it
document.addEventListener('click',e=>{
  const t=e.target; if(!t||!t.closest) return;
  if(!t.closest('#mt-pmenu,[data-mt-menu],[data-mt-manage]')) document.getElementById('mt-pmenu')?.remove();
  if(!t.closest('#mt-fxmenu,[data-mt-bg]')) document.getElementById('mt-fxmenu')?.remove();
},true);
// ---- the phone opens WhatsApp / Telegram: the person stays in the meeting. The camera goes off (the others see the
// person minimized the app), the sound keeps going both ways where the phone allows it. Back in the browser:
// the camera comes back, a connection the phone broke meanwhile is made again.
function mtAwayCall(){
  if(!mt||!mt.peer) return;
  const h={Accept:'application/json','Content-Type':'application/json'}; const key=deviceKey(activeMember()); if(key) h.Authorization='Bearer '+key;
  try{fetch('/api/academy/meet/away',{method:'POST',credentials:'same-origin',keepalive:true,headers:h,body:JSON.stringify({code:mt.code,peer:mt.peer,guestKey:mt.guestKey||undefined})}).catch(()=>{});}catch{}
}
function mtGoAway(){
  if(!mt||mt.phase!=='in'||mt.away) return;
  mt.away=true; mtAwayCall();
  if(mt.camTrack&&mt.camTrack.enabled&&!mt.screenTrack){ mt.camAway=true; mt.camTrack.enabled=false; }
  mtBroadcast(); mtKick();
}
async function mtBack(){
  if(!mt||mt.phase!=='in'||!mt.away) return;
  mt.away=false;
  const ended=t=>t&&t.readyState==='ended';
  if(ended(mt.micTrack)||ended(mt.camTrack)){ mt.camAway=false; await mtRetryMedia(); }     // the phone took the camera / microphone away
  else if(mt.camAway&&mt.camTrack){ mt.camTrack.enabled=true; mt.camAway=false; }
  if(!mt) return;
  mtCtl(); mtTile('me'); mtBroadcast(); mtKick();
  setTimeout(()=>{ if(mt) for(const c of Object.values(mt.pcs)) if(c.pc.connectionState!=='connected') mtRestart(c); },2500);
}
document.addEventListener('visibilitychange',()=>{ if(document.visibilityState==='hidden') mtGoAway(); else mtBack(); });
window.addEventListener('pageshow',()=>{ if(document.visibilityState==='visible') mtBack(); });
window.addEventListener('pagehide',e=>{
  if(e.persisted) return mtGoAway();                    // kept in the back-forward cache: may come back
  if(mt&&mt.peer&&mt.phase==='in'){ mtLeaveCall(mt.code,mt.peer,mt.guestKey); mt.phase='done'; }   // reload / tab closed: leave now
});
document.addEventListener('submit',async e=>{
  const f=e.target;
  if(f.id==='mt-new'){
    e.preventDefault(); const b=f.querySelector('[type=submit]'); b.disabled=true;
    try{const d=await apiRaw('meet/create',{title:f.title.value}); mtData=null; await mtLoad(); mtOpen(d.room.code);}
    catch(x){b.disabled=false; siteDialog({text:mtErrText(x)});}
  }
  if(f.id==='mt-topic'||f.id==='mt-title-form'){
    e.preventDefault(); const b=f.querySelector('[type=submit]'); b.disabled=true;
    try{ mtData=await apiRaw('meet/title',{title:f.title.value}); if(mt&&mt.room&&mt.room.mine) mt.room.title=mtData.room.title;
         mtNotice('✓ '+mtt('saved'),1800); if(f.id==='mt-topic') render(); else f.title.blur(); }
    catch(x){ siteDialog({text:mtErrText(x)}); }
    finally{ b.disabled=false; }
  }
  if(f.id==='mt-rename-form'){
    e.preventDefault(); if(!mt||mt.phase!=='in') return;
    const name=String(f.name.value||'').split(/\s+/).filter(Boolean).join(' ').slice(0,60);
    if(!name){ f.name.focus(); return; }
    const b=f.querySelector('[type=submit]'); b.disabled=true;
    try{ await apiRaw('meet/rename',{code:mt.code,peer:mt.peer,name,guestKey:mt.guestKey||undefined});
         mt.shownName=name; if(mt.guest) mt.name=name;
         document.getElementById('mt-rename')?.remove(); mtTile('me'); mtNotice('✓ '+mtt('renamed'),1800); }
    catch(x){ b.disabled=false; siteDialog({text:mtErrText(x)}); }
  }
  if(f.id==='mt-bylink'){
    e.preventDefault(); const code=mtCodeFrom(f.link.value);
    if(!code) return siteDialog({text:mtt('notFound')});
    mtOpen(code);
  }
});
document.addEventListener('click',async e=>{
  const t=e.target.closest&&e.target.closest('[data-mt-site],[data-mt-mini],[data-mt-tiny],[data-mt-bubble],[data-mt-menu],[data-mt-manage],[data-mt-do],[data-mt-ask],[data-mt-vol-mute],[data-mt-bg],[data-mt-fx],[data-mt-share],[data-mt-renew],[data-mt-retry],[data-mt-material],[data-mt-pick-src],[data-mt-pick-close],[data-mt-show-close],[data-mt-sound],[data-mt-open],[data-mt-copy],[data-mt-end],[data-mt-del],[data-mt-reopen],[data-mt-join],[data-mt-cancel],[data-mt-close],[data-mt-mic],[data-mt-cam],[data-mt-screen],[data-mt-leave],[data-mt-rename],[data-mt-rename-close],[data-mt-lang]');
  if(!t) return;
  const d=t.dataset;
  if(d.mtOpen) return mtOpen(d.mtOpen);
  if(d.mtShare){ try{await navigator.share({title:mtt('title'),text:mtt('shareText'),url:mtLink(d.mtShare)});}catch{} return; }
  if(t.hasAttribute('data-mt-renew')){ if(!await siteDialog({text:mtt('renewAsk'),ok:mtt('renew'),cancel:mtt('cancel'),danger:true})) return;
    try{ if(mt) mtLeave(true); mtData=await apiRaw('meet/renew',{}); render(); mtNotice('✓ '+mtt('renewed')); }catch(x){siteDialog({text:mtErrText(x)});} return; }
  if(d.mtCopy){ const url=mtLink(d.mtCopy);
    try{await navigator.clipboard.writeText(url);}catch{ window.prompt(mtt('copy'),url); return; }
    mtNotice('✓ '+mtt('copied'));
    if(!t.dataset.mtWas){ t.dataset.mtWas=t.innerHTML; t.innerHTML='✓ '+esc(mtt('copied')); t.classList.add('mt-done');
      setTimeout(()=>{ t.innerHTML=t.dataset.mtWas; delete t.dataset.mtWas; t.classList.remove('mt-done'); },2500); }
    return; }
  if(d.mtEnd){ if(!await siteDialog({text:mtt('endAsk'),ok:mtt('end'),cancel:mtt('cancel'),danger:true})) return;
    try{mtData=await apiRaw('meet/end',{code:d.mtEnd}); if(mt&&mt.code===d.mtEnd) mtLeave(true); render();}catch(x){siteDialog({text:mtErrText(x)});} return; }
  if(d.mtDel){ if(!await siteDialog({text:mtt('delAsk'),ok:mtt('del'),cancel:mtt('cancel'),danger:true})) return;
    try{mtData=await apiRaw('meet/remove',{code:d.mtDel}); if(mt&&mt.code===d.mtDel) mtLeave(true); render();}catch(x){siteDialog({text:mtErrText(x)});} return; }
  if(d.mtReopen!==undefined&&d.mtReopen){ try{mtData=await apiRaw('meet/reopen',{code:d.mtReopen}); render();}catch(x){siteDialog({text:mtErrText(x)});} return; }
  if(!mt) return;
  if(t.hasAttribute('data-mt-join')) return mtJoin();
  if(t.hasAttribute('data-mt-cancel')||t.hasAttribute('data-mt-close')||t.hasAttribute('data-mt-leave')) return mtLeave();
  if(t.hasAttribute('data-mt-retry')) return mtRetryMedia();
  if(t.hasAttribute('data-mt-mic')) return mtToggle('mic');
  if(t.hasAttribute('data-mt-cam')) return mtToggle('cam');
  if(t.hasAttribute('data-mt-screen')) return (mtCanPresent()||mt.screenTrack)?mtScreen():null;
  if(t.hasAttribute('data-mt-site')) return (mtCanPresent()||mt.siteMode)?mtSite():null;
  if(t.hasAttribute('data-mt-tiny')) return mtMiniTiny(true);
  if(t.hasAttribute('data-mt-bubble')){ const st=mtStage(); return st._dragAt&&Date.now()-st._dragAt<400?null:mtMiniTiny(false); }
  if(t.hasAttribute('data-mt-mini')) return (mt.siteMode||mt.siteView)?mtSiteMini(!mtStage().classList.contains('mt-mini')):null;
  if(t.hasAttribute('data-mt-material')) return mtCanPresent()?mtPick():null;
  if(d.mtMenu) return mtPeerMenu(d.mtMenu,t);
  if(t.hasAttribute('data-mt-manage')) return mtManageMenu(t);
  if(d.mtDo){ document.getElementById('mt-pmenu')?.remove(); return mtDo(d.mtDo,d.mtTarget); }
  if(d.mtAsk){ const k=d.mtAsk; document.getElementById('mt-ask')?.remove(); if(k!=='no') mtTurnOn(k); return; }
  if(t.hasAttribute('data-mt-bg')) return mtFxMenu();
  if(d.mtFx) return mtFxSet(d.mtFx);
  if(d.mtPickSrc) return mtShowStart(d.mtPickSrc, d.mtPickTitle||'');
  if(t.hasAttribute('data-mt-pick-close')) return document.getElementById('mt-pick')?.remove();
  if(t.hasAttribute('data-mt-rename-close')) return document.getElementById('mt-rename')?.remove();
  if(t.hasAttribute('data-mt-rename')) return mt&&mt.phase==='in'&&mtRename();
  if(d.mtLang){ if(!mt||!MT_LANGS.includes(d.mtLang)||state.lang===d.mtLang) return;
    setLanguage(d.mtLang); mtRelabel(); if(mt.scriptOpen&&typeof mtScriptOpen==='function') mtScriptOpen(mt.scriptOpen); if(mt.show&&mt.show.mine) mtNotice(mtt('langNote'),3500); return; }
  if(t.hasAttribute('data-mt-show-close')) return mtShowSend(null);
  if(t.hasAttribute('data-mt-sound')){ const v=document.querySelector('#mt-show video'); mtAudioCtx(); if(v){v.muted=false; v.play().catch(()=>{});} t.remove(); return; }
  if(t.hasAttribute('data-mt-vol-mute')){ const r=document.querySelector('[data-mt-vol]'); const now=mtVolPref(); mtVolSet(now>0?0:(mt.volBack||80)); if(now>0) mt.volBack=now; if(r) r.value=mtVolPref(); return; }
});
Object.assign(T.ru,{meet:'Онлайн-встречи'});Object.assign(T.az,{meet:'Onlayn görüşlər'});Object.assign(T.en,{meet:'Online meetings'});Object.assign(T.tr,{meet:'Çevrimiçi görüşmeler'});

// ---- profile photo on the cover
function mtPhotoOk(p){ return typeof p==='string'&&/^\/media\/[A-Za-z0-9._-]{1,120}$/.test(p)?p:''; }
async function mtPhotoLoad(){
  if(!mt||mt.guest) return;
  try{ if(!pfData) pfData=await apiRaw('profile'); }catch{}
  if(!mt) return;
  const p=mtPhotoOk(pfData&&pfData.photo); if(p!==(mt.photo||'')){ mt.photo=p; mtTile('me'); mtBroadcast(); }
}
document.addEventListener('change',async e=>{
  const inp=e.target; if(!mt||!inp.closest||!inp.closest('[data-mt-photo]')||!inp.files||!inp.files[0]) return;
  const f=inp.files[0]; inp.value='';
  if(!/^image\//.test(f.type)){ siteDialog({text:pft('badFile')}); return; }
  const {blob,name}=await pfShrink(f);          // any gallery picture (HEIC too, where the browser can read it) becomes a JPEG up to 800 px
  try{
    pfData=await apiRaw('profile/photo',null,blob,{'X-File-Name':encodeURIComponent(name)});
    if(!mt) return;
    mt.photo=mtPhotoOk(pfData&&pfData.photo); mtTile('me'); mtBroadcast(); mtNotice('✓ '+mtt('photoSaved'));
  }catch(err){ siteDialog({text:pfError(err)}); }
});

// ---- «Material»: the next lesson button (in the header, and big on the last picture once the lesson has ended)
function mtSeqNextTitle(){ const k=typeof seqNext==='function'?seqNext():null, it=k&&[...preparatory,...modules].find(x=>x.key===k); return it?lessonName(it):''; }
function mtNextBtn(panel,src,ended){
  if(!panel||!panel.isConnected) return;
  const nx=mtNextVideo(src), head=panel.querySelector('.mt-show-head'), label=NX_TX[state.lang]||NX_TX.en;
  panel.querySelector('.mt-next')?.remove(); panel.querySelector('.mt-next-end')?.remove();
  if(!nx||!head) return;
  const b=document.createElement('button'); b.type='button'; b.className='mt-ghost mt-next'; b.dataset.mtPickSrc=nx.src; b.dataset.mtPickTitle=nx.title;
  b.append(label+': '); const bb=document.createElement('b'); bb.textContent=nx.title; b.append(bb,' →');
  head.querySelector('b')?.after(b);
  if(ended){
    const e=document.createElement('button'); e.type='button'; e.className='mt-next-end'; e.dataset.mtPickSrc=nx.src; e.dataset.mtPickTitle=nx.title;
    e.textContent='▶ '+label+': '+nx.title+' →'; panel.append(e);
  }
}
