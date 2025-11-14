# Socket.IO Oda Sistemi

Vue 3 ve Socket.IO kullanarak geliştirilmiş gerçek zamanlı sohbet oda uygulaması.

## Proje Amacı

Bu proje Nodejs ve Socket.io ile basit şekilde oda ve mesaj mantığını anlatmak içindir.


## 🚀 Özellikler

- ✅ Gerçek zamanlı mesajlaşma
- ✅ Çoklu oda desteği
- ✅ Dinamik oda oluşturma
- ✅ Kullanıcı katılım/ayrılma bildirimleri
- ✅ Responsive tasarım (Tailwind CSS)
- ✅ Vue 3 Options API
- ✅ Socket.IO ile WebSocket iletişimi

## 📋 Gereksinimler

- Node.js (v14 veya üzeri)
- npm veya yarn

## 🛠️ Kurulum

1. Projeyi klonlayın:
```bash
git clone github.com/hasanablak/nodejs-with-socket.io-easy-room
cd socket.io-oda
```

2. Bağımlılıkları yükleyin:
```bash
npm install
```

3. Sunucuyu başlatın:
```bash
node server.js
```

4. Tarayıcınızda açın:
```
http://localhost:3005
```

## 📦 Kullanılan Teknolojiler

- **Frontend:**
  - Vue 3 (Options API)
  - Tailwind CSS
  - Socket.IO Client

- **Backend:**
  - Node.js
  - Express.js
  - Socket.IO Server

## 🎯 Kullanım

1. Uygulama açıldığında size bir Socket Session ID atanır
2. Yeni bir oda oluşturmak veya mevcut bir odaya katılmak için oda adını girin
3. Odaya girdikten sonra mesaj göndermeye başlayabilirsiniz
4. Sol panelden diğer odalara geçiş yapabilirsiniz
5. "Ayrıl" butonu ile odadan çıkabilirsiniz

## 🔧 Yapılandırma

Sunucu portu ve diğer ayarlar `server.js` dosyasından düzenlenebilir:

```javascript
const PORT = 3005; // Port numarasını değiştirin
```

## 📝 Proje Yapısı

```
nodejs-with-socket.io-easy-room/
├── index.html      # Frontend (Vue 3 + Socket.IO Client)
├── server.js       # Backend (Express + Socket.IO Server)
├── package.json    # Proje bağımlılıkları
└── README.md       # Proje dokümantasyonu
```

## 🔌 Socket.IO Events

### Client → Server
- `join-room`: Odaya katılma/oda oluşturma
- `leave-room`: Odadan ayrılma
- `message`: Mesaj gönderme

### Server → Client
- `connected`: Bağlantı kuruldu (socketId ve odalar)
- `message`: Yeni mesaj alındı
- `user-joined`: Kullanıcı odaya katıldı
- `user-left`: Kullanıcı odadan ayrıldı
- `rooms-updated`: Oda listesi güncellendi

## 🤝 Katkıda Bulunma

1. Fork edin
2. Feature branch oluşturun (`git checkout -b feature/amazing-feature`)
3. Değişikliklerinizi commit edin (`git commit -m 'feat: Add amazing feature'`)
4. Branch'inizi push edin (`git push origin feature/amazing-feature`)
5. Pull Request oluşturun

## 📄 Lisans

Bu proje MIT lisansı altında lisanslanmıştır.

## 👤 Geliştirici

Hasan Ablak

## 🐛 Bilinen Sorunlar

- Sayfa yenilendiğinde mesaj geçmişi kaybolur (veritabanı entegrasyonu gerekli)
- Kullanıcı isimlendirmesi henüz mevcut değil

## 🚧 Gelecek Özellikler

- [ ] Kullanıcı isimleri
- [ ] Mesaj geçmişi (MongoDB/PostgreSQL)
- [ ] Özel mesajlaşma
- [ ] Dosya paylaşımı
- [ ] Emoji desteği
- [ ] Kullanıcı avatarları


