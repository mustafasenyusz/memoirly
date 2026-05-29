Memoirly
Memoirly, kişisel anılarımı dijital ortamda düzenli ve güvenli bir şekilde tutmak için geliştirdiğim bir mobil uygulama projesi. Bu projeyi sadece bir uygulama olarak değil, aynı zamanda yazılım geliştirme sürecindeki teknik yolculuğumun bir parçası olarak görüyorum.

Geçmişte benzer bir günlük uygulaması geliştirme girişimim olmuştu. O zamanlar state yönetimini sadece useState gibi temel yapıları kullanarak çözmeye çalışıyordum. Uygulama basitken her şey yolundaydı ancak veri sayısı arttıkça ve ekranlar arası veri taşımak gerektiğinde kodun kontrolü zorlaşmaya başlamıştı. Her parçanın birbiriyle tutarsız olduğu bir yapıda geliştirme yapmak, projenin ilerlemesini yavaşlatan bir engele dönüşmüştü.

Memoirly projesinde bu sorunu aşmak için Redux Toolkit kullanmaya karar verdim. Veri yönetimini merkezi bir noktaya taşımak, uygulamanın anı ekleme, listeleme veya silme gibi fonksiyonlarının çok daha kararlı çalışmasını sağladı. Şu anki aşamada verilerin telefonda kalıcı olması için AsyncStorage yapısını kullanıyorum. Bu sayede uygulama kapatılıp açıldığında anılar silinmiyor.

Şu an bir veritabanı altyapısı kullanmıyorum ancak bu konudaki öğrenme sürecim aktif bir şekilde devam ediyor. SQL üzerine çalışıyorum ve öğrendiğim bu yeni yetkinlikleri en kısa sürede projeye dahil etmeyi planlıyorum. Bir sonraki aşamada yerel depolamadan daha profesyonel bir veritabanı yapısına geçerek, verileri daha verimli işleyebileceğim bir mimari kuracağım.

Bu proje benim için sadece kod yazmaktan ibaret değil; karşılaştığım zorlukları nasıl daha iyi bir mimariyle aşabileceğimi gözlemlediğim bir süreç. SQL entegrasyonu ve geliştirmelerle birlikte projenin evrimini görmeye devam edeceğim.

Project Overview
Memoirly is a personal diary app I am building to document my daily experiences. This project serves as a key milestone in my development journey, moving away from simple state management to a more structured and professional architecture.

In my previous attempts, I relied entirely on basic hooks for managing data. As the application expanded, that approach became unmanageable and hindered my progress. By incorporating Redux Toolkit into Memoirly, I have centralized the data flow, which has significantly improved the app's stability and maintainability.

Currently, I am using AsyncStorage to ensure data persistence, allowing users to save their memories locally on their devices. While the app currently operates without a formal database, I am actively learning SQL. My next goal is to implement a robust database infrastructure to replace the local storage, which will allow for more scalable data handling.

This project is a work in progress and a reflection of my growth as a developer. I am documenting the lessons I learn along the way and look forward to transitioning this app to a full-stack database environment.
