{\rtf1\ansi\ansicpg1252\cocoartf2709
\cocoatextscaling0\cocoaplatform0{\fonttbl\f0\froman\fcharset0 Times-Roman;}
{\colortbl;\red255\green255\blue255;\red0\green0\blue0;}
{\*\expandedcolortbl;;\cssrgb\c0\c0\c0;}
\margl1440\margr1440\vieww11520\viewh8400\viewkind0
\deftab720
\pard\pardeftab720\partightenfactor0

\f0\fs29\fsmilli14667 \cf0 \expnd0\expndtw0\kerning0
\outl0\strokewidth0 \strokec2 // Name of the cache
\fs24 \

\fs29\fsmilli14667 const CACHE_NAME = 'lcars-cache-v1';
\fs24 \
\

\fs29\fsmilli14667 // Files to cache for offline use
\fs24 \

\fs29\fsmilli14667 const FILES_TO_CACHE = [
\fs24 \

\fs29\fsmilli14667 \'a0\'a0'./',
\fs24 \

\fs29\fsmilli14667 \'a0\'a0'./index.html',
\fs24 \

\fs29\fsmilli14667 \'a0\'a0'./manifest.json',
\fs24 \

\fs29\fsmilli14667 \'a0\'a0'./icons/icon-192.png',
\fs24 \

\fs29\fsmilli14667 \'a0\'a0'./icons/icon-512.png',
\fs24 \

\fs29\fsmilli14667 \'a0\'a0'./sounds/beep.wav',
\fs24 \

\fs29\fsmilli14667 \'a0\'a0'./sounds/chirp.wav',
\fs24 \

\fs29\fsmilli14667 \'a0\'a0'./sounds/redalert.wav'
\fs24 \

\fs29\fsmilli14667 ];
\fs24 \
\

\fs29\fsmilli14667 // Install event: cache all files
\fs24 \

\fs29\fsmilli14667 self.addEventListener('install', (event) => \{
\fs24 \

\fs29\fsmilli14667 \'a0\'a0event.waitUntil(
\fs24 \

\fs29\fsmilli14667 \'a0\'a0\'a0\'a0caches.open(CACHE_NAME).then((cache) => \{
\fs24 \

\fs29\fsmilli14667 \'a0\'a0\'a0\'a0\'a0\'a0return cache.addAll(FILES_TO_CACHE);
\fs24 \

\fs29\fsmilli14667 \'a0\'a0\'a0\'a0\})
\fs24 \

\fs29\fsmilli14667 \'a0\'a0);
\fs24 \

\fs29\fsmilli14667 \'a0\'a0self.skipWaiting();
\fs24 \

\fs29\fsmilli14667 \});
\fs24 \
\

\fs29\fsmilli14667 // Activate event: cleanup old caches if needed
\fs24 \

\fs29\fsmilli14667 self.addEventListener('activate', (event) => \{
\fs24 \

\fs29\fsmilli14667 \'a0\'a0event.waitUntil(
\fs24 \

\fs29\fsmilli14667 \'a0\'a0\'a0\'a0caches.keys().then((keyList) =>
\fs24 \

\fs29\fsmilli14667 \'a0\'a0\'a0\'a0\'a0\'a0Promise.all(
\fs24 \

\fs29\fsmilli14667 \'a0\'a0\'a0\'a0\'a0\'a0\'a0\'a0keyList.map((key) => \{
\fs24 \

\fs29\fsmilli14667 \'a0\'a0\'a0\'a0\'a0\'a0\'a0\'a0\'a0\'a0if (key !== CACHE_NAME) return caches.delete(key);
\fs24 \

\fs29\fsmilli14667 \'a0\'a0\'a0\'a0\'a0\'a0\'a0\'a0\})
\fs24 \

\fs29\fsmilli14667 \'a0\'a0\'a0\'a0\'a0\'a0)
\fs24 \

\fs29\fsmilli14667 \'a0\'a0\'a0\'a0)
\fs24 \

\fs29\fsmilli14667 \'a0\'a0);
\fs24 \

\fs29\fsmilli14667 \'a0\'a0self.clients.claim();
\fs24 \

\fs29\fsmilli14667 \});
\fs24 \
\

\fs29\fsmilli14667 // Fetch event: serve cached content if offline
\fs24 \

\fs29\fsmilli14667 self.addEventListener('fetch', (event) => \{
\fs24 \

\fs29\fsmilli14667 \'a0\'a0event.respondWith(
\fs24 \

\fs29\fsmilli14667 \'a0\'a0\'a0\'a0caches.match(event.request).then((response) => \{
\fs24 \

\fs29\fsmilli14667 \'a0\'a0\'a0\'a0\'a0\'a0return response || fetch(event.request);
\fs24 \

\fs29\fsmilli14667 \'a0\'a0\'a0\'a0\})
\fs24 \

\fs29\fsmilli14667 \'a0\'a0);
\fs24 \

\fs29\fsmilli14667 \});
\fs24 \
}