# Design References

Откройте index.html или запустите `python3 -m http.server 8000` и перейдите на http://localhost:8000/. Сборка не требуется. Избранное хранится в браузере.

## Добавление через GitHub

1. В папке media выберите Add file → Upload files. Загрузите свои изображения или видео и сохраните изменения в main.
2. Откройте library.js, нажмите карандаш и сразу после первой строки добавьте запись с запятой в конце.

```js
{title:'Пример', category:'Сайты', files:['home.webp','menu.webp'], source:'https://example.com/'},
```

3. Замените пример своими данными. Укажите уникальную ссылку на оригинал в source. Один файл создаёт отдельную карточку, несколько файлов — карусель. Для видео используйте files:['demo.mp4'] и добавьте poster:'cover.jpg'. Новые категории появляются автоматически.
4. Нажмите Commit changes. После обновления GitHub Pages изменения появятся на доске.

## Публикация

При наличии GitHub CLI с правами владельца maksim431 выполните bash publish.sh из распакованной папки. Скрипт предназначен для первой публикации в новый или пустой репозиторий.

Вручную загрузите файлы и папку media в корень ветки main. В Settings → Pages выберите Deploy from a branch → main → / (root) → Save.

## Стартовая коллекция

Макеты созданы для этой библиотеки. Источники ведут к оригинальным файлам. Фотографии с Unsplash перечислены ниже.
- https://images.unsplash.com/photo-1464822759023-fed622ff2c3b
- https://images.unsplash.com/photo-1497366754035-f200968a6e72
- https://images.unsplash.com/photo-1500530855697-b586d89ba3ee
- https://images.unsplash.com/photo-1519608487953-e999c86e7455
- https://images.unsplash.com/photo-1542291026-7eec264c27ff
- https://images.unsplash.com/photo-1600210492486-724fe5c67fb0
