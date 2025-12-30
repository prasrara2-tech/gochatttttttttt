// sw.js - Service Worker GoChat
self.addEventListener('push', function(event) {
    const data = event.data ? event.data.json() : { title: 'Pesan Baru', body: 'Seseorang mengirim pesan.' };
    
    const options = {
        body: data.body,
        icon: 'icon-192.png', // sesuaikan dengan file icon Anda
        badge: 'icon-192.png',
        vibrate: [100, 50, 100],
        data: {
            url: 'index.html'
        }
    };

    event.waitUntil(
        self.notificationPermission.showNotification(data.title, options)
    );
});

self.addEventListener('notificationclick', function(event) {
    event.notification.close();
    event.waitUntil(
        clients.openWindow(event.notification.data.url)
    );
});