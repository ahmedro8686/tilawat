/* تلاوات الشيخ عبد الحميد زايد — سكربت الصفحة.
   لا يعتمد على أي مكتبة أو شبكة: يعمل بفتح index.html مباشرة. */
(function () {
  'use strict';

  var RECITER = 'الشيخ عبد الحميد زايد';


  /* جذر الموقع: صفحات التلاوة في مجلد فرعي، فالمسارات النسبية

     للملفات الصوتية والصور بتحتاج بادئة '../'. */

  var ROOT = document.documentElement.getAttribute('data-root') || '';

  function mediaUrl(path) {

    if (!path) return path;

    if (/^[a-z]+:\/\//i.test(path) || path.charAt(0) === '/') return path;

    return ROOT + path;

  }

  // مرتّبة بترتيب المصحف. لكل تلاوة: اسم السورة، ورقمها، ونطاق الآيات، ومدتها بالثواني، وملفها.
  var TRACKS = [
    { surah: 'البقرة', number: 2, kind: 'range', from: 124, to: 138, year: 2026, seconds: 395, file: 'audio/s002-124-138.mp3' },
    { surah: 'البقرة', number: 2, kind: 'range', from: 142, to: 173, year: 2026, seconds: 835, file: 'audio/s002-142-173.mp3' },
    { surah: 'البقرة', number: 2, kind: 'range', from: 238, to: 251, year: 2026, seconds: 465, file: 'audio/s002-238-251.mp3' },
    { surah: 'البقرة', number: 2, kind: 'range', from: 253, to: 259, year: 2026, seconds: 328, file: 'audio/rec-075.m4a' },
    { surah: 'البقرة', number: 2, kind: 'range', from: 253, to: 259, year: 2026, seconds: 351, file: 'audio/s002-253-259.mp3' },
    { surah: 'البقرة', number: 2, kind: 'range', from: 260, to: 284, year: 2026, seconds: 851, file: 'audio/s002-260-284.mp3' },
    { surah: 'آل عمران', number: 3, kind: 'range', from: 1, to: 41, year: 2026, seconds: 952, file: 'audio/s003-1-41.mp3' },
    { surah: 'آل عمران', number: 3, kind: 'range', from: 14, to: 27, year: 2026, seconds: 429, file: 'audio/rec-076.m4a' },
    { surah: 'آل عمران', number: 3, kind: 'range', from: 77, to: 84, year: 2026, seconds: 256, file: 'audio/rec-060.m4a' },
    { surah: 'آل عمران', number: 3, kind: 'range', from: 92, to: 107, year: 2026, seconds: 393, file: 'audio/s003-92-107.mp3' },
    { surah: 'آل عمران', number: 3, kind: 'range', from: 109, to: 152, year: 2026, seconds: 1007, file: 'audio/s003-109-152.mp3' },
    { surah: 'آل عمران', number: 3, kind: 'range', from: 129, to: 139, year: 2026, seconds: 215, file: 'audio/rec-065.m4a' },
    { surah: 'آل عمران', number: 3, kind: 'range', from: 139, to: 148, year: 2026, seconds: 221, file: 'audio/rec-084.m4a' },
    { surah: 'آل عمران', number: 3, kind: 'range', from: 185, to: 195, year: 2026, seconds: 374, file: 'audio/rec-079.m4a' },
    { surah: 'النساء', number: 4, kind: 'range', from: 44, to: 57, year: 2026, seconds: 332, file: 'audio/rec-066.m4a' },
    { surah: 'النساء', number: 4, kind: 'range', from: 49, to: 63, year: 2026, seconds: 392, file: 'audio/nisa-49-63.m4a' },
    { surah: 'النساء', number: 4, kind: 'range', from: 64, to: 76, year: 2026, seconds: 276, file: 'audio/rec-039.m4a' },
    { surah: 'النساء', number: 4, kind: 'range', from: 74, to: 86, year: 2025, seconds: 436, file: 'https://raw.githubusercontent.com/ahmedro8686/tilawat/media/rec-a19.mp3' },
    { surah: 'النساء', number: 4, kind: 'range', from: 105, to: 122, year: 2026, seconds: 423, file: 'audio/rec-068.m4a' },
    { surah: 'النساء', number: 4, kind: 'range', from: 105, to: 113, year: 2026, seconds: 226, file: 'audio/nisa-105-113.mp3' },
    { surah: 'النساء', number: 4, kind: 'range', from: 105, to: 122, year: 2026, seconds: 447, file: 'audio/rec-040.m4a' },
    { surah: 'النساء', number: 4, kind: 'range', from: 105, to: 121, year: 2025, seconds: 403, file: 'https://raw.githubusercontent.com/ahmedro8686/tilawat/media/rec-a17.mp3' },
    { surah: 'المائدة', number: 5, kind: 'range', from: 17, to: 25, year: 2026, seconds: 269, file: 'audio/rec-035.m4a' },
    { surah: 'المائدة', number: 5, kind: 'range', from: 14, to: 19, year: 2025, seconds: 314, file: 'https://raw.githubusercontent.com/ahmedro8686/tilawat/media/rec-a07.mp3' },
    { surah: 'المائدة', number: 5, kind: 'range', from: 17, to: 44, year: 2026, seconds: 857, file: 'audio/s005-17.mp3' },
    { surah: 'المائدة', number: 5, kind: 'range', from: 18, to: 32, year: 2026, seconds: 494, file: 'audio/maidah-18-32.mp3' },
    { surah: 'المائدة', number: 5, kind: 'range', from: 67, to: 81, year: 2026, seconds: 461, file: 'audio/maidah-67-81.mp3' },
    { surah: 'المائدة', number: 5, kind: 'range', from: 89, to: 103, year: 2025, seconds: 450, file: 'https://raw.githubusercontent.com/ahmedro8686/tilawat/media/rec-a21.mp3' },
    { surah: 'الأنعام', number: 6, kind: 'range', from: 12, to: 30, year: 2026, seconds: 439, file: 'audio/rec-078.m4a' },
    { surah: 'الأنعام', number: 6, kind: 'range', from: 12, to: 28, year: 2026, seconds: 349, file: 'audio/anam-12-28.mp3' },
    { surah: 'الأنعام', number: 6, kind: 'range', from: 12, to: 32, year: 2025, seconds: 536, file: 'https://raw.githubusercontent.com/ahmedro8686/tilawat/media/rec-a05.mp3' },
    { surah: 'الأنعام', number: 6, kind: 'range', from: 30, to: 49, year: 2026, seconds: 461, file: 'audio/rec-016.m4a' },
    { surah: 'الأنعام', number: 6, kind: 'range', from: 59, to: 73, year: 2026, seconds: 417, file: 'audio/rec-092.m4a' },
    { surah: 'الأنعام', number: 6, kind: 'range', from: 59, to: 73, year: 2026, seconds: 452, file: 'audio/anam-59-73.mp3' },
    { surah: 'الأنعام', number: 6, kind: 'range', from: 93, to: 108, year: 2026, seconds: 461, file: 'audio/anam-93-108.mp3' },
    { surah: 'الأنعام', number: 6, kind: 'range', from: 159, to: 165, year: 2026, seconds: 163, file: 'https://raw.githubusercontent.com/ahmedro8686/tilawat/media/rec-070a.mp3' },
    { surah: 'التغابن', number: 64, kind: 'range', from: 14, to: 18, year: 2026, seconds: 88, file: 'https://raw.githubusercontent.com/ahmedro8686/tilawat/media/rec-070b.mp3' },
    { surah: 'الأعراف', number: 7, kind: 'range', from: 1, to: 10, year: 2026, seconds: 168, file: 'audio/rec-021.m4a' },
    { surah: 'الأعراف', number: 7, kind: 'range', from: 25, to: 42, year: 2026, seconds: 529, file: 'audio/rec-014.m4a' },
    { surah: 'الأعراف', number: 7, kind: 'range', from: 37, to: 51, year: 2026, seconds: 495, file: 'audio/araf-37-51.mp3' },
    { surah: 'الأعراف', number: 7, kind: 'range', from: 40, to: 53, year: 2026, seconds: 399, file: 'audio/araf-40-53.mp3' },
    { surah: 'الأعراف', number: 7, kind: 'range', from: 40, to: 53, year: 2025, seconds: 456, file: 'https://raw.githubusercontent.com/ahmedro8686/tilawat/media/rec-a16.mp3' },
    { surah: 'الأعراف', number: 7, kind: 'range', from: 50, to: 57, year: 2026, seconds: 324, file: 'audio/araf-50-57.mp3' },
    { surah: 'الأعراف', number: 7, kind: 'range', from: 85, to: 99, year: 2026, seconds: 382, file: 'audio/s007-85-99.mp3' },
    { surah: 'الأعراف', number: 7, kind: 'range', from: 142, to: 156, year: 2026, seconds: 734, file: 'audio/s007-142-156.mp3' },
    { surah: 'الأعراف', number: 7, kind: 'range', from: 163, to: 176, year: 2026, seconds: 351, file: 'audio/rec-090.m4a' },
    { surah: 'الأعراف', number: 7, kind: 'range', from: 163, to: 195, year: 2026, seconds: 787, file: 'audio/s007-163-195.mp3' },
    { surah: 'الأعراف', number: 7, kind: 'range', from: 175, to: 196, year: 2026, seconds: 573, file: 'audio/rec-089.m4a' },
    { surah: 'الأعراف', number: 7, kind: 'range', from: 179, to: 188, year: 2026, seconds: 268, file: 'audio/araf-179-188.mp3' },
    { surah: 'الأنفال', number: 8, kind: 'range', from: 45, to: 48, year: 2026, seconds: 98, file: 'audio/s008-45-48.mp3' },
    { surah: 'التوبة', number: 9, kind: 'range', from: 34, to: 43, year: 2026, seconds: 390, file: 'audio/tawbah-34-43.mp3' },
    { surah: 'التوبة', number: 9, kind: 'range', from: 34, to: 51, year: 2026, seconds: 546, file: 'audio/s009-34-51.mp3' },
    { surah: 'التوبة', number: 9, kind: 'range', from: 36, to: 40, year: 2026, seconds: 220, file: 'audio/rec-013.m4a' },
    { surah: 'التوبة', number: 9, kind: 'range', from: 38, to: 40, year: 2026, seconds: 128, file: 'audio/rec-057.m4a' },
    { surah: 'التوبة', number: 9, kind: 'range', from: 49, to: 55, year: 2026, seconds: 324, file: 'audio/s009-49.mp3' },
    { surah: 'التوبة', number: 9, kind: 'range', from: 73, to: 89, year: 2026, seconds: 413, file: 'audio/rec-096.m4a' },
    { surah: 'التوبة', number: 9, kind: 'range', from: 111, to: 116, year: 2026, seconds: 196, file: 'audio/rec-012.m4a' },
    { surah: 'التوبة', number: 9, kind: 'range', from: 111, to: 122, year: 2026, seconds: 414, file: 'audio/rec-069.m4a' },
    { surah: 'التوبة', number: 9, kind: 'range', from: 122, to: 129, year: 2025, seconds: 260, file: 'https://raw.githubusercontent.com/ahmedro8686/tilawat/media/rec-a11.mp3' },
    { surah: 'التوبة', number: 9, kind: 'range', from: 123, to: 129, year: 2026, seconds: 165, file: 'audio/rec-097.m4a' },
    { surah: 'يونس', number: 10, kind: 'range', from: 6, to: 17, year: 2026, seconds: 269, file: 'audio/rec-072.m4a' },
    { surah: 'يونس', number: 10, kind: 'range', from: 17, to: 33, year: 2026, seconds: 631, file: 'audio/yunus-17-33.mp3' },
    { surah: 'يونس', number: 10, kind: 'range', from: 26, to: 57, year: 2026, seconds: 695, file: 'audio/s010-26-57.mp3' },
    { surah: 'يونس', number: 10, kind: 'range', from: 31, to: 47, year: 2026, seconds: 476, file: 'audio/yunus-31-47.m4a' },
    { surah: 'يونس', number: 10, kind: 'range', from: 44, to: 53, year: 2026, seconds: 189, file: 'audio/s010-44.mp3' },
    { surah: 'يونس', number: 10, kind: 'range', from: 88, to: 109, year: 2026, seconds: 504, file: 'audio/rec-011.m4a' },
    { surah: 'هود', number: 11, kind: 'range', from: 25, to: 44, year: 2025, seconds: 444, file: 'https://raw.githubusercontent.com/ahmedro8686/tilawat/media/rec-a04.mp3' },
    { surah: 'هود', number: 11, kind: 'range', from: 36, to: 49, year: 2026, seconds: 330, file: 'audio/rec-082.m4a' },
    { surah: 'هود', number: 11, kind: 'range', from: 36, to: 49, year: 2025, seconds: 325, file: 'https://raw.githubusercontent.com/ahmedro8686/tilawat/media/rec-a22.mp3' },
    { surah: 'هود', number: 11, kind: 'range', from: 96, to: 109, year: 2026, seconds: 289, file: 'audio/hud-96-109.mp3' },
    { surah: 'هود', number: 11, kind: 'range', from: 96, to: 123, year: 2026, seconds: 546, file: 'audio/s011-96-123.mp3' },
    { surah: 'هود', number: 11, kind: 'range', from: 100, to: 117, year: 2025, seconds: 361, file: 'https://raw.githubusercontent.com/ahmedro8686/tilawat/media/rec-a10.mp3' },
    { surah: 'هود', number: 11, kind: 'range', from: 110, to: 117, year: 2026, seconds: 166, file: 'audio/hud-110-117.mp3' },
    { surah: 'يوسف', number: 12, kind: 'range', from: 15, to: 38, year: 2026, seconds: 391, file: 'audio/s012-15-38.mp3' },
    { surah: 'يوسف', number: 12, kind: 'range', from: 21, to: 29, year: 2026, seconds: 216, file: 'audio/rec-062.m4a' },
    { surah: 'يوسف', number: 12, kind: 'range', from: 30, to: 38, year: 2026, seconds: 254, file: 'audio/rec-063.m4a' },
    { surah: 'يوسف', number: 12, kind: 'range', from: 50, to: 87, year: 2026, seconds: 867, file: 'audio/s012-50-87.mp3' },
    { surah: 'يوسف', number: 12, kind: 'range', from: 69, to: 87, year: 2026, seconds: 451, file: 'audio/rec-093.m4a' },
    { surah: 'يوسف', number: 12, kind: 'range', from: 88, to: 111, year: 2026, seconds: 539, file: 'audio/s012-88-111.mp3' },
    { surah: 'إبراهيم', number: 14, kind: 'range', from: 13, to: 27, year: 2026, seconds: 383, file: 'audio/rec-083.m4a' },
    { surah: 'إبراهيم', number: 14, kind: 'range', from: 19, to: 31, year: 2025, seconds: 353, file: 'https://raw.githubusercontent.com/ahmedro8686/tilawat/media/rec-a15.mp3' },
    { surah: 'إبراهيم', number: 14, kind: 'range', from: 28, to: 41, year: 2026, seconds: 331, file: 'audio/ibrahim-28-41.mp3' },
    { surah: 'إبراهيم', number: 14, kind: 'range', from: 32, to: 52, year: 2026, seconds: 501, file: 'audio/rec-005.m4a' },
    { surah: 'إبراهيم', number: 14, kind: 'range', from: 35, to: 41, year: 2026, seconds: 138, file: 'audio/rec-049.m4a' },
    { surah: 'إبراهيم', number: 14, kind: 'range', from: 35, to: 52, year: 2025, seconds: 456, file: 'https://raw.githubusercontent.com/ahmedro8686/tilawat/media/rec-a14.mp3' },
    { surah: 'إبراهيم', number: 14, kind: 'range', from: 42, to: 52, year: 2026, seconds: 255, file: 'audio/ibrahim-42-52.mp3' },
    { surah: 'النحل', number: 16, kind: 'range', from: 90, to: 102, year: 2026, seconds: 318, file: 'audio/rec-045.m4a' },
    { surah: 'النحل', number: 16, kind: 'range', from: 45, to: 67, year: 2026, seconds: 374, file: 'audio/rec-004.m4a' },
    { surah: 'النحل', number: 16, kind: 'range', from: 80, to: 92, year: 2026, seconds: 322, file: 'audio/rec-026.m4a' },
    { surah: 'النحل', number: 16, kind: 'range', from: 118, to: 128, year: 2026, seconds: 194, file: 'audio/s016-118.mp3' },
    { surah: 'الإسراء', number: 17, kind: 'range', from: 1, to: 17, year: 2026, seconds: 365, file: 'audio/s017-1.mp3' },
    { surah: 'الإسراء', number: 17, kind: 'range', from: 9, to: 24, year: 2026, seconds: 346, file: 'audio/isra-9-24.mp3' },
    { surah: 'الإسراء', number: 17, kind: 'range', from: 9, to: 27, year: 2026, seconds: 389, file: 'audio/isra-9-27.mp3' },
    { surah: 'الإسراء', number: 17, kind: 'range', from: 18, to: 60, year: 2026, seconds: 732, file: 'audio/s017-18-60.mp3' },
    { surah: 'الإسراء', number: 17, kind: 'range', from: 22, to: 40, year: 2025, seconds: 385, file: 'https://raw.githubusercontent.com/ahmedro8686/tilawat/media/rec-a20.mp3' },
    { surah: 'الإسراء', number: 17, kind: 'range', from: 59, to: 77, year: 2026, seconds: 372, file: 'audio/s017-59-77.mp3' },
    { surah: 'الإسراء', number: 17, kind: 'range', from: 61, to: 104, year: 2026, seconds: 757, file: 'audio/s017-61-104.mp3' },
    { surah: 'الإسراء', number: 17, kind: 'range', from: 70, to: 85, year: 2026, seconds: 273, file: 'audio/isra-70-85.mp3' },
    { surah: 'الإسراء', number: 17, kind: 'range', from: 70, to: 96, year: 2026, seconds: 434, file: 'audio/isra-70-96.mp3' },
    { surah: 'الكهف', number: 18, kind: 'range', from: 61, to: 82, year: 2026, seconds: 381, file: 'audio/rec-034.m4a' },
    { surah: 'الكهف', number: 18, kind: 'range', from: 30, to: 44, year: 2026, seconds: 304, file: 'audio/kahf-30-44.mp3' },
    { surah: 'الكهف', number: 18, kind: 'range', from: 32, to: 51, year: 2026, seconds: 389, file: 'audio/rec-091.m4a' },
    { surah: 'الكهف', number: 18, kind: 'range', from: 45, to: 54, year: 2026, seconds: 273, file: 'audio/kahf-45-54.mp3' },
    { surah: 'الكهف', number: 18, kind: 'range', from: 57, to: 73, year: 2026, seconds: 261, file: 'audio/rec-051.m4a' },
    { surah: 'الكهف', number: 18, kind: 'range', from: 103, to: 110, year: 2026, seconds: 157, file: 'audio/rec-020.m4a' },
    { surah: 'مريم', number: 19, kind: 'range', from: 16, to: 50, year: 2026, seconds: 516, file: 'audio/maryam-16-50.mp3' },
    { surah: 'مريم', number: 19, kind: 'range', from: 41, to: 64, year: 2026, seconds: 373, file: 'audio/s019-41-64.mp3' },
    { surah: 'مريم', number: 19, kind: 'range', from: 59, to: 76, year: 2026, seconds: 274, file: 'audio/maryam-59-76.mp3' },
    { surah: 'مريم', number: 19, kind: 'range', from: 61, to: 98, year: 2026, seconds: 528, file: 'audio/maryam-61-98.mp3' },
    { surah: 'طه', number: 20, kind: 'range', from: 77, to: 114, year: 2026, seconds: 581, file: 'audio/rec-043.m4a' },
    { surah: 'طه', number: 20, kind: 'range', from: 1, to: 48, year: 2026, seconds: 410, file: 'audio/s020-1-48.mp3' },
    { surah: 'طه', number: 20, kind: 'range', from: 77, to: 101, year: 2026, seconds: 408, file: 'audio/rec-088.m4a' },
    { surah: 'طه', number: 20, kind: 'range', from: 112, to: 135, year: 2026, seconds: 451, file: 'audio/taha-112-135.mp3' },
    { surah: 'الأنبياء', number: 21, kind: 'range', from: 1, to: 24, year: 2026, seconds: 365, file: 'audio/anbiya-1-24.mp3' },
    { surah: 'الأنبياء', number: 21, kind: 'range', from: 1, to: 35, year: 2026, seconds: 494, file: 'audio/rec-015.m4a' },
    { surah: 'الأنبياء', number: 21, kind: 'range', from: 51, to: 73, year: 2025, seconds: 257, file: 'https://raw.githubusercontent.com/ahmedro8686/tilawat/media/rec-a02.mp3' },
    { surah: 'الأنبياء', number: 21, kind: 'range', from: 83, to: 112, year: 2026, seconds: 537, file: 'audio/rec-042.m4a' },
    { surah: 'الأنبياء', number: 21, kind: 'range', from: 87, to: 94, year: 2026, seconds: 156, file: 'audio/anbiya-87-94.mp3' },
    { surah: 'الأنبياء', number: 21, kind: 'range', from: 94, to: 112, year: 2026, seconds: 371, file: 'audio/anbiya-94-112.mp3' },
    { surah: 'الأنبياء', number: 21, kind: 'range', from: 95, to: 104, year: 2026, seconds: 225, file: 'audio/anbiya-95-104.mp3' },
    { surah: 'الحج', number: 22, kind: 'range', from: 5, to: 13, year: 2026, seconds: 241, file: 'audio/rec-001.m4a' },
    { surah: 'الحج', number: 22, kind: 'range', from: 38, to: 46, year: 2026, seconds: 190, file: 'audio/s022-38.mp3' },
    { surah: 'المؤمنون', number: 23, kind: 'range', from: 91, to: 118, year: 2026, seconds: 395, file: 'audio/rec-008.m4a' },
    { surah: 'المؤمنون', number: 23, kind: 'range', from: 74, to: 100, year: 2026, seconds: 337, file: 'audio/rec-048.m4a' },
    { surah: 'المؤمنون', number: 23, kind: 'range', from: 23, to: 56, year: 2026, seconds: 502, file: 'audio/rec-087.m4a' },
    { surah: 'المؤمنون', number: 23, kind: 'range', from: 97, to: 111, year: 2026, seconds: 281, file: 'audio/muminun-97-111.mp3' },
    { surah: 'النور', number: 24, kind: 'range', from: 1, to: 20, year: 2026, seconds: 379, file: 'audio/s024-1-20.mp3' },
    { surah: 'النور', number: 24, kind: 'range', from: 34, to: 46, year: 2026, seconds: 438, file: 'audio/nur-34-46.mp3' },
    { surah: 'النور', number: 24, kind: 'range', from: 34, to: 45, year: 2025, seconds: 418, file: 'https://raw.githubusercontent.com/ahmedro8686/tilawat/media/rec-a23.mp3' },
    { surah: 'الفرقان', number: 25, kind: 'range', from: 1, to: 19, year: 2026, seconds: 494, file: 'audio/furqan-1-19.mp3' },
    { surah: 'الفرقان', number: 25, kind: 'range', from: 20, to: 44, year: 2026, seconds: 408, file: 'audio/furqan-20-44.mp3' },
    { surah: 'الفرقان', number: 25, kind: 'range', from: 20, to: 55, year: 2026, seconds: 534, file: 'audio/rec-037.m4a' },
    { surah: 'الفرقان', number: 25, kind: 'range', from: 45, to: 77, year: 2026, seconds: 503, file: 'audio/s025-45-77.mp3' },
    { surah: 'الفرقان', number: 25, kind: 'range', from: 71, to: 77, year: 2026, seconds: 95, file: 'audio/furqan-71-77.mp3' },
    { surah: 'الشعراء', number: 26, kind: 'range', from: 69, to: 104, year: 2026, seconds: 314, file: 'audio/rec-002.m4a' },
    { surah: 'الشعراء', number: 26, kind: 'range', from: 69, to: 104, year: 2025, seconds: 420, file: 'https://raw.githubusercontent.com/ahmedro8686/tilawat/media/rec-a06.mp3' },
    { surah: 'الشعراء', number: 26, kind: 'range', from: 176, to: 227, year: 2026, seconds: 420, file: 'audio/s026-176-227.mp3' },
    { surah: 'النمل', number: 27, kind: 'range', from: 45, to: 66, year: 2026, seconds: 475, file: 'audio/rec-085.m4a' },
    { surah: 'النمل', number: 27, kind: 'range', from: 45, to: 64, year: 2026, seconds: 438, file: 'audio/s027-45-64.mp3' },
    { surah: 'النمل', number: 27, kind: 'range', from: 54, to: 64, year: 2026, seconds: 307, file: 'audio/naml-54-64.mp3' },
    { surah: 'النمل', number: 27, kind: 'range', from: 54, to: 64, year: 2026, seconds: 308, file: 'audio/rec-038.m4a' },
    { surah: 'النمل', number: 27, kind: 'range', from: 65, to: 93, year: 2026, seconds: 418, file: 'audio/s027-65-93.mp3' },
    { surah: 'النمل', number: 27, kind: 'range', from: 87, to: 93, year: 2026, seconds: 158, file: 'audio/naml-87-93.mp3' },
    { surah: 'القصص', number: 28, kind: 'range', from: 1, to: 20, year: 2026, seconds: 425, file: 'audio/s028-1-20.mp3' },
    { surah: 'القصص', number: 28, kind: 'range', from: 1, to: 50, year: 2026, seconds: 1063, file: 'audio/s028-1-50.mp3' },
    { surah: 'القصص', number: 28, kind: 'range', from: 30, to: 50, year: 2026, seconds: 493, file: 'audio/rec-003.m4a' },
    { surah: 'القصص', number: 28, kind: 'range', from: 56, to: 68, year: 2026, seconds: 256, file: 'audio/rec-046.m4a' },
    { surah: 'القصص', number: 28, kind: 'range', from: 76, to: 88, year: 2026, seconds: 393, file: 'audio/s028-76-88.mp3' },
    { surah: 'العنكبوت', number: 29, kind: 'range', from: 1, to: 13, year: 2026, seconds: 256, file: 'audio/rec-024.m4a' },
    { surah: 'العنكبوت', number: 29, kind: 'range', from: 41, to: 69, year: 2026, seconds: 581, file: 'audio/rec-036.m4a' },
    { surah: 'الروم', number: 30, kind: 'range', from: 1, to: 23, year: 2026, seconds: 393, file: 'audio/s030-1-23.mp3' },
    { surah: 'الروم', number: 30, kind: 'range', from: 33, to: 43, year: 2026, seconds: 275, file: 'audio/s030-33.mp3' },
    { surah: 'الروم', number: 30, kind: 'range', from: 41, to: 50, year: 2026, seconds: 220, file: 'audio/rum-41-50.mp3' },
    { surah: 'الروم', number: 30, kind: 'range', from: 41, to: 60, year: 2026, seconds: 464, file: 'audio/s030-41-60.mp3' },
    { surah: 'الروم', number: 30, kind: 'range', from: 50, to: 60, year: 2026, seconds: 204, file: 'audio/rum-50-60.mp3' },
    { surah: 'لقمان', number: 31, kind: 'range', from: 22, to: 34, year: 2026, seconds: 305, file: 'audio/luqman-22-34.mp3' },
    { surah: 'لقمان', number: 31, kind: 'range', from: 26, to: 34, year: 2026, seconds: 233, file: 'audio/rec-061.m4a' },
    { surah: 'الأحزاب', number: 33, kind: 'range', from: 23, to: 34, year: 2026, seconds: 254, file: 'audio/rec-081.m4a' },
    { surah: 'الأحزاب', number: 33, kind: 'range', from: 59, to: 73, year: 2026, seconds: 309, file: 'audio/ahzab-59-73.mp3' },
    { surah: 'الأحزاب', number: 33, kind: 'range', from: 59, to: 73, year: 2026, seconds: 265, file: 'audio/rec-007.m4a' },
    { surah: 'سبأ', number: 34, kind: 'range', from: 1, to: 42, year: 2026, seconds: 890, file: 'audio/rec-033.m4a' },
    { surah: 'سبأ', number: 34, kind: 'range', from: 10, to: 19, year: 2025, seconds: 283, file: 'https://raw.githubusercontent.com/ahmedro8686/tilawat/media/rec-a03.mp3' },
    { surah: 'فاطر', number: 35, kind: 'range', from: 1, to: 18, year: 2026, seconds: 532, file: 'audio/rec-019.m4a' },
    { surah: 'فاطر', number: 35, kind: 'range', from: 1, to: 10, year: 2026, seconds: 259, file: 'audio/fatir-1-10.mp3' },
    { surah: 'فاطر', number: 35, kind: 'range', from: 9, to: 18, year: 2026, seconds: 301, file: 'audio/rec-050.m4a' },
    { surah: 'فاطر', number: 35, kind: 'range', from: 11, to: 18, year: 2026, seconds: 242, file: 'audio/fatir-11-18.mp3' },
    { surah: 'فاطر', number: 35, kind: 'range', from: 19, to: 28, year: 2026, seconds: 173, file: 'audio/fatir-19-28.mp3' },
    { surah: 'فاطر', number: 35, kind: 'range', from: 29, to: 45, year: 2026, seconds: 511, file: 'audio/fatir-29-45.mp3' },
    { surah: 'يس', number: 36, kind: 'range', from: 18, to: 40, year: 2026, seconds: 379, file: 'audio/yasin-18-40.mp3' },
    { surah: 'يس', number: 36, kind: 'range', from: 36, to: 54, year: 2026, seconds: 282, file: 'audio/rec-027.m4a' },
    { surah: 'يس', number: 36, kind: 'range', from: 36, to: 70, year: 2026, seconds: 488, file: 'audio/rec-077.m4a' },
    { surah: 'يس', number: 36, kind: 'range', from: 36, to: 70, year: 2026, seconds: 480, file: 'audio/yasin-36-70.mp3' },
    { surah: 'يس', number: 36, kind: 'range', from: 68, to: 83, year: 2026, seconds: 250, file: 'audio/s036-68-83.mp3' },
    { surah: 'يس', number: 36, kind: 'range', from: 77, to: 83, year: 2026, seconds: 111, file: 'audio/rec-059.m4a' },
    { surah: 'الصافات', number: 37, kind: 'range', from: 39, to: 182, year: 2026, seconds: 1063, file: 'audio/saffat-39-182.mp3' },
    { surah: 'الصافات', number: 37, kind: 'range', from: 123, to: 182, year: 2026, seconds: 494, file: 'audio/saffat-123-182.mp3' },
    { surah: 'الصافات', number: 37, kind: 'range', from: 123, to: 182, year: 2025, seconds: 524, file: 'audio/rec-a12.mp3' },
    { surah: 'ص', number: 38, kind: 'range', from: 27, to: 66, year: 2026, seconds: 515, file: 'audio/rec-094.m4a' },
    { surah: 'ص', number: 38, kind: 'range', from: 27, to: 44, year: 2026, seconds: 274, file: 'audio/sad-27-44.mp3' },
    { surah: 'ص', number: 38, kind: 'range', from: 30, to: 44, year: 2026, seconds: 200, file: 'audio/rec-055.m4a' },
    { surah: 'ص', number: 38, kind: 'range', from: 45, to: 64, year: 2026, seconds: 253, file: 'audio/sad-45-64.mp3' },
    { surah: 'الزمر', number: 39, kind: 'range', from: 8, to: 26, year: 2026, seconds: 504, file: 'audio/zumar-8-26.mp3' },
    { surah: 'الزمر', number: 39, kind: 'range', from: 22, to: 40, year: 2025, seconds: 430, file: 'audio/rec-a13.mp3' },
    { surah: 'الزمر', number: 39, kind: 'range', from: 27, to: 46, year: 2026, seconds: 376, file: 'audio/s039-27-46.mp3' },
    { surah: 'الزمر', number: 39, kind: 'range', from: 60, to: 75, year: 2026, seconds: 328, file: 'audio/rec-095.m4a' },
    { surah: 'الزمر', number: 39, kind: 'range', from: 68, to: 75, year: 2026, seconds: 238, file: 'audio/zumar-68-75.mp3' },
    { surah: 'غافر', number: 40, kind: 'range', from: 23, to: 46, year: 2026, seconds: 525, file: 'audio/rec-047.m4a' },
    { surah: 'غافر', number: 40, kind: 'range', from: 1, to: 20, year: 2026, seconds: 476, file: 'audio/ghafir-1-20.mp3' },
    { surah: 'غافر', number: 40, kind: 'range', from: 1, to: 20, year: 2025, seconds: 448, file: 'https://raw.githubusercontent.com/ahmedro8686/tilawat/media/rec-a08.mp3' },
    { surah: 'غافر', number: 40, kind: 'range', from: 13, to: 20, year: 2026, seconds: 475, file: 'audio/s040-13.mp3' },
    { surah: 'غافر', number: 40, kind: 'range', from: 30, to: 46, year: 2026, seconds: 459, file: 'audio/s040-30.mp3' },
    { surah: 'غافر', number: 40, kind: 'range', from: 36, to: 51, year: 2026, seconds: 380, file: 'audio/s040-36-51.mp3' },
    { surah: 'غافر', number: 40, kind: 'range', from: 58, to: 77, year: 2026, seconds: 381, file: 'audio/rec-029.m4a' },
    { surah: 'فصلت', number: 41, kind: 'range', from: 19, to: 28, year: 2026, seconds: 248, file: 'audio/rec-052.m4a' },
    { surah: 'فصلت', number: 41, kind: 'range', from: 19, to: 36, year: 2026, seconds: 370, file: 'audio/fussilat-19-36.mp3' },
    { surah: 'فصلت', number: 41, kind: 'range', from: 19, to: 35, year: 2025, seconds: 371, file: 'https://raw.githubusercontent.com/ahmedro8686/tilawat/media/rec-a25.mp3' },
    { surah: 'فصلت', number: 41, kind: 'range', from: 39, to: 54, year: 2026, seconds: 496, file: 'audio/fussilat-39-54-b.mp3' },
    { surah: 'فصلت', number: 41, kind: 'range', from: 45, to: 51, year: 2026, seconds: 174, file: 'audio/fussilat-45-51.mp3' },
    { surah: 'الشورى', number: 42, kind: 'range', from: 7, to: 53, year: 2026, seconds: 1144, file: 'audio/s042-7.mp3' },
    { surah: 'الشورى', number: 42, kind: 'range', from: 17, to: 31, year: 2026, seconds: 325, file: 'audio/rec-017.m4a' },
    { surah: 'الشورى', number: 42, kind: 'range', from: 17, to: 36, year: 2025, seconds: 483, file: 'https://raw.githubusercontent.com/ahmedro8686/tilawat/media/rec-a18.mp3' },
    { surah: 'الشورى', number: 42, kind: 'range', from: 47, to: 53, year: 2026, seconds: 198, file: 'audio/rec-009.m4a' },
    { surah: 'الزخرف', number: 43, kind: 'range', from: 57, to: 89, year: 2026, seconds: 484, file: 'audio/rec-086.m4a' },
    { surah: 'الزخرف', number: 43, kind: 'range', from: 57, to: 89, year: 2026, seconds: 525, file: 'audio/s043-57-89.mp3' },
    { surah: 'الزخرف', number: 43, kind: 'range', from: 57, to: 89, year: 2025, seconds: 506, file: 'https://raw.githubusercontent.com/ahmedro8686/tilawat/media/rec-a24.mp3' },
    { surah: 'الدخان', number: 44, kind: 'range', from: 1, to: 16, year: 2026, seconds: 169, file: 'audio/rec-022.m4a' },
    { surah: 'الدخان', number: 44, kind: 'range', from: 38, to: 59, year: 2026, seconds: 210, file: 'audio/dukhan-38-59.mp3' },
    { surah: 'الجاثية', number: 45, kind: 'range', from: 1, to: 26, year: 2026, seconds: 478, file: 'audio/rec-028.m4a' },
    { surah: 'الجاثية', number: 45, kind: 'range', from: 12, to: 27, year: 2026, seconds: 352, file: 'audio/jathiya-12-27.mp3' },
    { surah: 'الجاثية', number: 45, kind: 'range', from: 12, to: 36, year: 2026, seconds: 481, file: 'audio/s045-12-36.mp3' },
    { surah: 'الجاثية', number: 45, kind: 'range', from: 27, to: 37, year: 2025, seconds: 208, file: 'https://raw.githubusercontent.com/ahmedro8686/tilawat/media/rec-a09.mp3' },
    { surah: 'الأحقاف', number: 46, kind: 'range', from: 21, to: 35, year: 2026, seconds: 376, file: 'audio/rec-018.m4a' },
    { surah: 'الفتح', number: 48, kind: 'range', from: 27, to: 29, year: 2026, seconds: 148, file: 'audio/fath-27-29.mp3' },
    { surah: 'ق', number: 50, kind: 'range', from: 1, to: 35, year: 2026, seconds: 532, file: 'audio/rec-030.m4a' },
    { surah: 'ق', number: 50, kind: 'range', from: 1, to: 35, year: 2026, seconds: 562, file: 'audio/qaf-1-35.m4a' },
    { surah: 'الذاريات', number: 51, kind: 'range', from: 1, to: 37, year: 2026, seconds: 298, file: 'audio/rec-074.m4a' },
    { surah: 'الذاريات', number: 51, kind: 'range', from: 46, to: 60, year: 2026, seconds: 165, file: 'audio/s051-46.mp3' },
    { surah: 'النجم', number: 53, kind: 'range', from: 1, to: 40, year: 2026, seconds: 378, file: 'audio/s053-1-40.mp3' },
    { surah: 'النجم', number: 53, kind: 'range', from: 1, to: 42, year: 2026, seconds: 376, file: 'audio/s053-1.mp3' },
    { surah: 'النجم', number: 53, kind: 'range', from: 26, to: 42, year: 2026, seconds: 196, file: 'audio/rec-064.m4a' },
    { surah: 'الرحمن', number: 55, kind: 'range', from: 1, to: 25, year: 2026, seconds: 201, file: 'audio/rahman-1-25.mp3' },
    { surah: 'الرحمن', number: 55, kind: 'range', from: 1, to: 28, year: 2026, seconds: 249, file: 'audio/rec-023.m4a' },
    { surah: 'الرحمن', number: 55, kind: 'range', from: 1, to: 47, year: 2026, seconds: 469, file: 'audio/rec-032.m4a' },
    { surah: 'الرحمن', number: 55, kind: 'range', from: 26, to: 46, year: 2026, seconds: 236, file: 'audio/rahman-26-46.mp3' },
    { surah: 'الواقعة', number: 56, kind: 'range', from: 41, to: 74, year: 2026, seconds: 338, file: 'audio/waqia-41-74.mp3' },
    { surah: 'الواقعة', number: 56, kind: 'range', from: 63, to: 96, year: 2025, seconds: 253, file: 'https://raw.githubusercontent.com/ahmedro8686/tilawat/media/rec-a01.mp3' },
    { surah: 'الواقعة', number: 56, kind: 'range', from: 75, to: 96, year: 2026, seconds: 229, file: 'audio/waqia-75-96.mp3' },
    { surah: 'الواقعة', number: 56, kind: 'range', from: 75, to: 92, year: 2026, seconds: 211, file: 'audio/rec-044.m4a' },
    { surah: 'الحديد', number: 57, kind: 'range', from: 11, to: 17, year: 2026, seconds: 235, file: 'audio/hadid-11-17.mp3' },
    { surah: 'الحديد', number: 57, kind: 'range', from: 11, to: 19, year: 2026, seconds: 291, file: 'audio/rec-080.m4a' },
    { surah: 'الحديد', number: 57, kind: 'range', from: 16, to: 20, year: 2026, seconds: 214, file: 'audio/rec-010.m4a' },
    { surah: 'الحديد', number: 57, kind: 'range', from: 16, to: 21, year: 2026, seconds: 219, file: 'audio/rec-067.m4a' },
    { surah: 'الحديد', number: 57, kind: 'range', from: 18, to: 24, year: 2026, seconds: 285, file: 'audio/hadid-18-24.mp3' },
    { surah: 'الحديد', number: 57, kind: 'range', from: 20, to: 24, year: 2026, seconds: 161, file: 'audio/rec-073.m4a' },
    { surah: 'التحريم', number: 66, kind: 'range', from: 6, to: 12, year: 2026, seconds: 231, file: 'audio/tahrim-6-12.mp3' },
    { surah: 'الحاقة', number: 69, kind: 'range', from: 1, to: 24, year: 2026, seconds: 196, file: 'audio/haqqah-b.mp3' },
    { surah: 'الحاقة', number: 69, kind: 'range', from: 19, to: 37, year: 2026, seconds: 212, file: 'audio/haqqah-19-37.mp3' },
    { surah: 'الحاقة', number: 69, kind: 'range', from: 25, to: 43, year: 2026, seconds: 130, file: 'audio/haqqah-a.mp3' },
    { surah: 'نوح', number: 71, kind: 'range', from: 17, to: 28, year: 2026, seconds: 157, file: 'audio/nuh-zayed.mp3' },
    { surah: 'النبأ', number: 78, kind: 'range', from: 31, to: 40, year: 2026, seconds: 131, file: 'audio/rec-071.m4a' },
    { surah: 'الذاريات', number: 51, kind: 'range', from: 46, to: 60, year: 2025, seconds: 216, file: 'https://raw.githubusercontent.com/ahmedro8686/tilawat/media/rec-b01.mp3' },
    { surah: 'الأحزاب', number: 33, kind: 'range', from: 63, to: 73, year: 2025, seconds: 198, file: 'https://raw.githubusercontent.com/ahmedro8686/tilawat/media/rec-b02.mp3' },
    { surah: 'فاطر', number: 35, kind: 'range', from: 36, to: 45, year: 2025, seconds: 308, file: 'https://raw.githubusercontent.com/ahmedro8686/tilawat/media/rec-b03.mp3' },
    { surah: 'المؤمنون', number: 23, kind: 'range', from: 84, to: 96, year: 2025, seconds: 149, file: 'https://raw.githubusercontent.com/ahmedro8686/tilawat/media/rec-b04.mp3' },
    { surah: 'التوبة', number: 9, kind: 'range', from: 1, to: 33, year: 2025, seconds: 769, file: 'https://raw.githubusercontent.com/ahmedro8686/tilawat/media/rec-b05.mp3' },
    { surah: 'غافر', number: 40, kind: 'range', from: 1, to: 17, year: 2025, seconds: 368, file: 'https://raw.githubusercontent.com/ahmedro8686/tilawat/media/rec-b06.mp3' },
    { surah: 'غافر', number: 40, kind: 'range', from: 36, to: 55, year: 2025, seconds: 406, file: 'https://raw.githubusercontent.com/ahmedro8686/tilawat/media/rec-b07.mp3' },
    { surah: 'الأحزاب', number: 33, kind: 'range', from: 35, to: 39, year: 2025, seconds: 185, file: 'https://raw.githubusercontent.com/ahmedro8686/tilawat/media/rec-b08.mp3' },
    { surah: 'الصافات', number: 37, kind: 'range', from: 123, to: 182, year: 2025, seconds: 452, file: 'https://raw.githubusercontent.com/ahmedro8686/tilawat/media/rec-b09.mp3' },
    { surah: 'يونس', number: 10, kind: 'range', from: 26, to: 41, year: 2025, seconds: 393, file: 'https://raw.githubusercontent.com/ahmedro8686/tilawat/media/rec-b10.mp3' },
    { surah: 'الأعراف', number: 7, kind: 'range', from: 172, to: 187, year: 2025, seconds: 435, file: 'https://raw.githubusercontent.com/ahmedro8686/tilawat/media/rec-b11.m4a' },
    { surah: 'آل عمران', number: 3, kind: 'range', from: 133, to: 148, year: 2025, seconds: 360, file: 'https://raw.githubusercontent.com/ahmedro8686/tilawat/media/rec-b12.mp3' },
    { surah: 'التحريم', number: 66, kind: 'range', from: 9, to: 12, year: 2025, seconds: 95, file: 'https://raw.githubusercontent.com/ahmedro8686/tilawat/media/rec-b13.mp3' },
    { surah: 'الأنعام', number: 6, kind: 'range', from: 93, to: 108, year: 2025, seconds: 461, file: 'https://raw.githubusercontent.com/ahmedro8686/tilawat/media/rec-b14.mp3' },
    { surah: 'المائدة', number: 5, kind: 'range', from: 33, to: 39, year: 2025, seconds: 152, file: 'https://raw.githubusercontent.com/ahmedro8686/tilawat/media/rec-b15.mp3' },
    { surah: 'الإسراء', number: 17, kind: 'range', from: 70, to: 96, year: 2025, seconds: 446, file: 'https://raw.githubusercontent.com/ahmedro8686/tilawat/media/rec-b16.mp3' },
    { surah: 'الإسراء', number: 17, kind: 'range', from: 9, to: 20, year: 2025, seconds: 230, file: 'https://raw.githubusercontent.com/ahmedro8686/tilawat/media/rec-b17.mp3' },
    { surah: 'المائدة', number: 5, kind: 'range', from: 72, to: 76, year: 2025, seconds: 139, file: 'https://raw.githubusercontent.com/ahmedro8686/tilawat/media/rec-b18.mp3' },
    { surah: 'المائدة', number: 5, kind: 'range', from: 109, to: 120, year: 2025, seconds: 376, file: 'https://raw.githubusercontent.com/ahmedro8686/tilawat/media/rec-b19.mp3' },
    { surah: 'الأحقاف', number: 46, kind: 'range', from: 20, to: 28, year: 2025, seconds: 208, file: 'https://raw.githubusercontent.com/ahmedro8686/tilawat/media/rec-c01.mp3' },
    { surah: 'الأحقاف', number: 46, kind: 'range', from: 29, to: 35, year: 2025, seconds: 171, file: 'https://raw.githubusercontent.com/ahmedro8686/tilawat/media/rec-c02.mp3' },
    { surah: 'يونس', number: 10, kind: 'range', from: 34, to: 44, year: 2025, seconds: 253, file: 'https://raw.githubusercontent.com/ahmedro8686/tilawat/media/rec-c03.m4a' },
    { surah: 'الأنفال', number: 8, kind: 'range', from: 53, to: 61, year: 2025, seconds: 187, file: 'https://raw.githubusercontent.com/ahmedro8686/tilawat/media/rec-c04.mp3' },
    { surah: 'الأنفال', number: 8, kind: 'range', from: 62, to: 69, year: 2025, seconds: 182, file: 'https://raw.githubusercontent.com/ahmedro8686/tilawat/media/rec-c05.mp3' },
    { surah: 'الأنفال', number: 8, kind: 'range', from: 20, to: 28, year: 2025, seconds: 157, file: 'https://raw.githubusercontent.com/ahmedro8686/tilawat/media/rec-c06.mp3' },
    { surah: 'الحجرات', number: 49, kind: 'range', from: 6, to: 12, year: 2025, seconds: 252, file: 'https://raw.githubusercontent.com/ahmedro8686/tilawat/media/rec-c07.mp3' },
    { surah: 'يونس', number: 10, kind: 'range', from: 26, to: 52, year: 2025, seconds: 454, file: 'https://raw.githubusercontent.com/ahmedro8686/tilawat/media/rec-c08.mp3' },
    { surah: 'الحج', number: 22, kind: 'range', from: 1, to: 18, year: 2025, seconds: 410, file: 'https://raw.githubusercontent.com/ahmedro8686/tilawat/media/rec-c09.mp3' },
    { surah: 'الحج', number: 22, kind: 'range', from: 19, to: 33, year: 2025, seconds: 267, file: 'https://raw.githubusercontent.com/ahmedro8686/tilawat/media/rec-c10.mp3' },
    { surah: 'فصلت', number: 41, kind: 'range', from: 19, to: 36, year: 2025, seconds: 349, file: 'https://raw.githubusercontent.com/ahmedro8686/tilawat/media/rec-c11.mp3' },
    { surah: 'النحل', number: 16, kind: 'range', from: 40, to: 74, year: 2025, seconds: 705, file: 'https://raw.githubusercontent.com/ahmedro8686/tilawat/media/rec-c12.mp3' },
    { surah: 'غافر', number: 40, kind: 'range', from: 49, to: 65, year: 2025, seconds: 294, file: 'https://raw.githubusercontent.com/ahmedro8686/tilawat/media/rec-c13.mp3' },
    { surah: 'الطور', number: 52, kind: 'range', from: 29, to: 49, year: 2025, seconds: 217, file: 'https://raw.githubusercontent.com/ahmedro8686/tilawat/media/rec-c14.mp3' },
    { surah: 'الحج', number: 22, kind: 'range', from: 52, to: 69, year: 2025, seconds: 397, file: 'https://raw.githubusercontent.com/ahmedro8686/tilawat/media/rec-c15.mp3' },
    { surah: 'النور', number: 24, kind: 'range', from: 44, to: 58, year: 2025, seconds: 385, file: 'https://raw.githubusercontent.com/ahmedro8686/tilawat/media/rec-c16.mp3' },
    { surah: 'الشعراء', number: 26, kind: 'range', from: 105, to: 140, year: 2025, seconds: 247, file: 'https://raw.githubusercontent.com/ahmedro8686/tilawat/media/rec-c17.mp3' },
    { surah: 'النمل', number: 27, kind: 'range', from: 67, to: 93, year: 2025, seconds: 510, file: 'https://raw.githubusercontent.com/ahmedro8686/tilawat/media/rec-c18.mp3' },
    { surah: 'الأحقاف', number: 46, kind: 'range', from: 29, to: 35, year: 2025, seconds: 245, file: 'https://raw.githubusercontent.com/ahmedro8686/tilawat/media/rec-c20a.mp3' },
    { surah: 'الذاريات', number: 51, kind: 'range', from: 47, to: 60, year: 2025, seconds: 245, file: 'https://raw.githubusercontent.com/ahmedro8686/tilawat/media/rec-c20b.mp3' },
    { surah: 'البقرة', number: 2, kind: 'range', from: 135, to: 141, year: 2025, seconds: 206, file: 'https://raw.githubusercontent.com/ahmedro8686/tilawat/media/rec-d01.mp3' },
    { surah: 'الجاثية', number: 45, kind: 'range', from: 12, to: 20, year: 2025, seconds: 191, file: 'https://raw.githubusercontent.com/ahmedro8686/tilawat/media/rec-d02.mp3' },
    { surah: 'لقمان', number: 31, kind: 'range', from: 20, to: 28, year: 2025, seconds: 191, file: 'https://raw.githubusercontent.com/ahmedro8686/tilawat/media/rec-d03.mp3' },
    { surah: 'ق', number: 50, kind: 'range', from: 1, to: 45, year: 2025, seconds: 649, file: 'https://raw.githubusercontent.com/ahmedro8686/tilawat/media/rec-d05.m4a' },
    { surah: 'إبراهيم', number: 14, kind: 'range', from: 32, to: 52, year: 2025, seconds: 389, file: 'https://raw.githubusercontent.com/ahmedro8686/tilawat/media/rec-d06.mp3' },
    { surah: 'الإنسان', number: 76, kind: 'range', from: 1, to: 31, year: 2025, seconds: 332, file: 'https://raw.githubusercontent.com/ahmedro8686/tilawat/media/rec-d07.mp3' },
    { surah: 'الروم', number: 30, kind: 'range', from: 20, to: 32, year: 2025, seconds: 274, file: 'https://raw.githubusercontent.com/ahmedro8686/tilawat/media/rec-d08.mp3' },
    { surah: 'البقرة', number: 2, kind: 'range', from: 113, to: 134, year: 2025, seconds: 538, file: 'https://raw.githubusercontent.com/ahmedro8686/tilawat/media/rec-d09.m4a' },
    { surah: 'العنكبوت', number: 29, kind: 'range', from: 53, to: 69, year: 2025, seconds: 327, file: 'https://raw.githubusercontent.com/ahmedro8686/tilawat/media/rec-d10.mp3' },
    { surah: 'الأنبياء', number: 21, kind: 'range', from: 94, to: 112, year: 2025, seconds: 293, file: 'https://raw.githubusercontent.com/ahmedro8686/tilawat/media/rec-d11.mp3' },
    { surah: 'فاطر', number: 35, kind: 'range', from: 29, to: 45, year: 2025, seconds: 467, file: 'https://raw.githubusercontent.com/ahmedro8686/tilawat/media/rec-d12.mp3' },
    { surah: 'النحل', number: 16, kind: 'range', from: 65, to: 89, year: 2025, seconds: 477, file: 'https://raw.githubusercontent.com/ahmedro8686/tilawat/media/rec-d13.mp3' },
    { surah: 'الأنعام', number: 6, kind: 'range', from: 12, to: 20, year: 2025, seconds: 193, file: 'https://raw.githubusercontent.com/ahmedro8686/tilawat/media/rec-d14.mp3' },
    { surah: 'النساء', number: 4, kind: 'range', from: 94, to: 104, year: 2025, seconds: 386, file: 'https://raw.githubusercontent.com/ahmedro8686/tilawat/media/rec-d15.mp3' },
    { surah: 'يس', number: 36, kind: 'range', from: 13, to: 35, year: 2025, seconds: 311, file: 'https://raw.githubusercontent.com/ahmedro8686/tilawat/media/rec-d16.mp3' },
    { surah: 'الأنعام', number: 6, kind: 'range', from: 19, to: 21, year: 2025, seconds: 399, file: 'https://raw.githubusercontent.com/ahmedro8686/tilawat/media/rec-d17.m4a' },
    { surah: 'آل عمران', number: 3, kind: 'range', from: 133, to: 148, year: 2025, seconds: 382, file: 'https://raw.githubusercontent.com/ahmedro8686/tilawat/media/rec-d18.mp3' },
    { surah: 'الأنعام', number: 6, kind: 'range', from: 52, to: 58, year: 2025, seconds: 188, file: 'https://raw.githubusercontent.com/ahmedro8686/tilawat/media/rec-d19.mp3' },
    { surah: 'الأنعام', number: 6, kind: 'range', from: 141, to: 150, year: 2025, seconds: 405, file: 'https://raw.githubusercontent.com/ahmedro8686/tilawat/media/rec-d20.mp3' },
    { surah: 'الأنعام', number: 6, kind: 'range', from: 83, to: 94, year: 2025, seconds: 386, file: 'https://raw.githubusercontent.com/ahmedro8686/tilawat/media/rec-d21.mp3' },
    { surah: 'النبأ', number: 78, kind: 'range', from: 31, to: 40, year: 2025, seconds: 135, file: 'https://raw.githubusercontent.com/ahmedro8686/tilawat/media/rec-d22.mp3' },
    { surah: 'الأنعام', number: 6, kind: 'range', from: 21, to: 28, year: 2025, seconds: 179, file: 'https://raw.githubusercontent.com/ahmedro8686/tilawat/media/rec-d23.mp3' },
    { surah: 'طه', number: 20, kind: 'range', from: 115, to: 130, year: 2025, seconds: 252, file: 'https://raw.githubusercontent.com/ahmedro8686/tilawat/media/rec-e02.mp3' },
    { surah: 'الأنعام', number: 6, kind: 'range', from: 12, to: 20, year: 2025, seconds: 196, file: 'https://raw.githubusercontent.com/ahmedro8686/tilawat/media/rec-e03.mp3' },
    { surah: 'النور', number: 24, kind: 'range', from: 1, to: 26, year: 2025, seconds: 579, file: 'https://raw.githubusercontent.com/ahmedro8686/tilawat/media/rec-e04.mp3' },
    { surah: 'النور', number: 24, kind: 'range', from: 27, to: 44, year: 2025, seconds: 712, file: 'https://raw.githubusercontent.com/ahmedro8686/tilawat/media/rec-e05.mp3' },
    { surah: 'الفرقان', number: 25, kind: 'range', from: 1, to: 32, year: 2025, seconds: 650, file: 'https://raw.githubusercontent.com/ahmedro8686/tilawat/media/rec-e06.mp3' },
    { surah: 'النور', number: 24, kind: 'range', from: 58, to: 64, year: 2025, seconds: 366, file: 'https://raw.githubusercontent.com/ahmedro8686/tilawat/media/rec-e07.mp3' },
    { surah: 'الزخرف', number: 43, kind: 'range', from: 57, to: 89, year: 2025, seconds: 490, file: 'https://raw.githubusercontent.com/ahmedro8686/tilawat/media/rec-e08.mp3' },
    { surah: 'الزخرف', number: 43, kind: 'range', from: 57, to: 73, year: 2025, seconds: 327, file: 'https://raw.githubusercontent.com/ahmedro8686/tilawat/media/rec-e10.m4a' },
    { surah: 'الزخرف', number: 43, kind: 'range', from: 74, to: 89, year: 2025, seconds: 263, file: 'https://raw.githubusercontent.com/ahmedro8686/tilawat/media/rec-e11.m4a' },
    { surah: 'العنكبوت', number: 29, kind: 'range', from: 22, to: 27, year: 2025, seconds: 163, file: 'https://raw.githubusercontent.com/ahmedro8686/tilawat/media/rec-e12.m4a' },
    { surah: 'التوبة', number: 9, kind: 'range', from: 111, to: 129, year: 2025, seconds: 502, file: 'https://raw.githubusercontent.com/ahmedro8686/tilawat/media/rec-e13.mp3' },
    { surah: 'إبراهيم', number: 14, kind: 'range', from: 24, to: 41, year: 2025, seconds: 371, file: 'https://raw.githubusercontent.com/ahmedro8686/tilawat/media/rec-e14.mp3' },
    { surah: 'سبأ', number: 34, kind: 'range', from: 15, to: 39, year: 2025, seconds: 537, file: 'https://raw.githubusercontent.com/ahmedro8686/tilawat/media/rec-e15.m4a' },
    { surah: 'يوسف', number: 12, kind: 'range', from: 1, to: 29, year: 2025, seconds: 862, file: 'https://raw.githubusercontent.com/ahmedro8686/tilawat/media/rec-e16.mp3' },
    { surah: 'الصافات', number: 37, kind: 'range', from: 39, to: 122, year: 2025, seconds: 573, file: 'https://raw.githubusercontent.com/ahmedro8686/tilawat/media/rec-e17.m4a' },
    { surah: 'غافر', number: 40, kind: 'range', from: 2, to: 15, year: 2025, seconds: 658, file: 'https://raw.githubusercontent.com/ahmedro8686/tilawat/media/rec-e19.m4a' },
    { surah: 'الأحزاب', number: 33, kind: 'range', from: 28, to: 44, year: 2025, seconds: 436, file: 'https://raw.githubusercontent.com/ahmedro8686/tilawat/media/rec-e20.mp3' },
    { surah: 'الحديد', number: 57, kind: 'range', from: 16, to: 22, year: 2025, seconds: 324, file: 'https://raw.githubusercontent.com/ahmedro8686/tilawat/media/rec-e21.mp3' },
    { surah: 'ص', number: 38, kind: 'range', from: 30, to: 44, year: 2025, seconds: 200, file: 'https://raw.githubusercontent.com/ahmedro8686/tilawat/media/rec-e09.mp3' },
    { surah: 'النساء', number: 4, kind: 'range', from: 27, to: 41, year: 2025, seconds: 428, file: 'https://raw.githubusercontent.com/ahmedro8686/tilawat/media/rec-f01.mp3' },
    { surah: 'الأنعام', number: 6, kind: 'range', from: 56, to: 67, year: 2025, seconds: 342, file: 'https://raw.githubusercontent.com/ahmedro8686/tilawat/media/rec-f05.mp3' },
    { surah: 'الأعراف', number: 7, kind: 'range', from: 85, to: 93, year: 2025, seconds: 262, file: 'https://raw.githubusercontent.com/ahmedro8686/tilawat/media/rec-f06.mp3' },
    { surah: 'هود', number: 11, kind: 'range', from: 113, to: 123, year: 2025, seconds: 203, file: 'https://raw.githubusercontent.com/ahmedro8686/tilawat/media/rec-f07.mp3' },
    { surah: 'يونس', number: 10, kind: 'range', from: 26, to: 36, year: 2025, seconds: 386, file: 'https://raw.githubusercontent.com/ahmedro8686/tilawat/media/rec-f08.mp3' },
    { surah: 'يوسف', number: 12, kind: 'range', from: 19, to: 29, year: 2025, seconds: 288, file: 'https://raw.githubusercontent.com/ahmedro8686/tilawat/media/rec-f09.mp3' },
    { surah: 'يوسف', number: 12, kind: 'range', from: 69, to: 92, year: 2025, seconds: 556, file: 'https://raw.githubusercontent.com/ahmedro8686/tilawat/media/rec-f10.mp3' },
    { surah: 'طه', number: 20, kind: 'range', from: 98, to: 114, year: 2025, seconds: 259, file: 'https://raw.githubusercontent.com/ahmedro8686/tilawat/media/rec-f13.mp3' },
    { surah: 'مريم', number: 19, kind: 'range', from: 75, to: 98, year: 2025, seconds: 256, file: 'https://raw.githubusercontent.com/ahmedro8686/tilawat/media/rec-f14.mp3' },
    { surah: 'المؤمنون', number: 23, kind: 'range', from: 101, to: 118, year: 2025, seconds: 286, file: 'https://raw.githubusercontent.com/ahmedro8686/tilawat/media/rec-f16.mp3' },
    { surah: 'الفرقان', number: 25, kind: 'range', from: 1, to: 15, year: 2025, seconds: 279, file: 'https://raw.githubusercontent.com/ahmedro8686/tilawat/media/rec-f17.mp3' },
    { surah: 'النمل', number: 27, kind: 'range', from: 15, to: 26, year: 2025, seconds: 230, file: 'https://raw.githubusercontent.com/ahmedro8686/tilawat/media/rec-f18.mp3' },
    { surah: 'النمل', number: 27, kind: 'range', from: 36, to: 44, year: 2025, seconds: 235, file: 'https://raw.githubusercontent.com/ahmedro8686/tilawat/media/rec-f19.mp3' },
    { surah: 'فاطر', number: 35, kind: 'range', from: 1, to: 11, year: 2025, seconds: 281, file: 'https://raw.githubusercontent.com/ahmedro8686/tilawat/media/rec-f21.m4a' },
    { surah: 'النور', number: 24, kind: 'range', from: 43, to: 52, year: 2025, seconds: 245, file: 'https://raw.githubusercontent.com/ahmedro8686/tilawat/media/rec-f23.mp3' },
    { surah: 'مريم', number: 19, kind: 'range', from: 16, to: 40, year: 2025, seconds: 358, file: 'https://raw.githubusercontent.com/ahmedro8686/tilawat/media/rec-f25.mp3' },
    { surah: 'القلم', number: 68, kind: 'range', from: 1, to: 33, year: 2025, seconds: 277, file: 'https://raw.githubusercontent.com/ahmedro8686/tilawat/media/rec-f26.mp3' },
    { surah: 'الحديد', number: 57, kind: 'range', from: 16, to: 24, year: 2025, seconds: 318, file: 'https://raw.githubusercontent.com/ahmedro8686/tilawat/media/rec-f29.mp3' },
    { surah: 'الأنفال', number: 8, kind: 'range', from: 36, to: 54, year: 2025, seconds: 557, file: 'https://raw.githubusercontent.com/ahmedro8686/tilawat/media/rec-f34.mp3' },
    { surah: 'التوبة', number: 9, kind: 'range', from: 28, to: 37, year: 2025, seconds: 342, file: 'https://raw.githubusercontent.com/ahmedro8686/tilawat/media/rec-f36.mp3' },
    { surah: 'التوبة', number: 9, kind: 'range', from: 67, to: 80, year: 2025, seconds: 396, file: 'https://raw.githubusercontent.com/ahmedro8686/tilawat/media/rec-f37.mp3' },
    { surah: 'يونس', number: 10, kind: 'range', from: 93, to: 103, year: 2025, seconds: 211, file: 'https://raw.githubusercontent.com/ahmedro8686/tilawat/media/rec-f39.mp3' },
    { surah: 'النساء', number: 4, kind: 'range', from: 114, to: 122, year: 2025, seconds: 234, file: 'https://raw.githubusercontent.com/ahmedro8686/tilawat/media/rec-f04.mp3' },
    { surah: 'إبراهيم', number: 14, kind: 'range', from: 7, to: 18, year: 2025, seconds: 358, file: 'https://raw.githubusercontent.com/ahmedro8686/tilawat/media/rec-f11.mp3' },
    { surah: 'الإسراء', number: 17, kind: 'range', from: 82, to: 96, year: 2025, seconds: 256, file: 'https://raw.githubusercontent.com/ahmedro8686/tilawat/media/rec-f12.mp3' },
    { surah: 'المؤمنون', number: 23, kind: 'range', from: 84, to: 101, year: 2025, seconds: 235, file: 'https://raw.githubusercontent.com/ahmedro8686/tilawat/media/rec-f15.mp3' },
    { surah: 'العنكبوت', number: 29, kind: 'range', from: 2, to: 13, year: 2025, seconds: 243, file: 'https://raw.githubusercontent.com/ahmedro8686/tilawat/media/rec-f20.mp3' },
    { surah: 'القلم', number: 68, kind: 'range', from: 34, to: 52, year: 2025, seconds: 209, file: 'https://raw.githubusercontent.com/ahmedro8686/tilawat/media/rec-f27.mp3' },
    { surah: 'النجم', number: 53, kind: 'range', from: 1, to: 26, year: 2025, seconds: 222, file: 'https://raw.githubusercontent.com/ahmedro8686/tilawat/media/rec-f28.m4a' },
    { surah: 'الشورى', number: 42, kind: 'range', from: 27, to: 46, year: 2025, seconds: 365, file: 'https://raw.githubusercontent.com/ahmedro8686/tilawat/media/rec-f30.mp3' },
    { surah: 'الحاقة', number: 69, kind: 'range', from: 25, to: 52, year: 2025, seconds: 232, file: 'https://raw.githubusercontent.com/ahmedro8686/tilawat/media/rec-f32.mp3' },
    { surah: 'الأعراف', number: 7, kind: 'range', from: 44, to: 58, year: 2025, seconds: 407, file: 'https://raw.githubusercontent.com/ahmedro8686/tilawat/media/rec-f35.mp3' },
    { surah: 'الأعراف', number: 7, kind: 'range', from: 165, to: 206, year: 2025, seconds: 851, file: 'https://raw.githubusercontent.com/ahmedro8686/tilawat/media/rec-f38.mp3' },

    { surah: 'الروم', number: 30, kind: 'range', from: 1, to: 19, year: 2025, seconds: 278, file: 'https://raw.githubusercontent.com/ahmedro8686/tilawat/media/rec-g01.mp3' },
    { surah: 'الشعراء', number: 26, kind: 'range', from: 87, to: 122, year: 2025, seconds: 134, note: 'الآيات ٨٧ إلى ١٢٢ · رواية رويس عن يعقوب', file: 'https://raw.githubusercontent.com/ahmedro8686/tilawat/media/rec-g02.mp3' },
    { surah: 'الدخان', number: 44, kind: 'range', from: 1, to: 17, year: 2025, seconds: 194, file: 'https://raw.githubusercontent.com/ahmedro8686/tilawat/media/rec-g03.mp3' },
    { surah: 'ق', number: 50, kind: 'range', from: 31, to: 45, year: 2025, seconds: 190, file: 'https://raw.githubusercontent.com/ahmedro8686/tilawat/media/rec-g04.mp3' },
    { surah: 'الذاريات', number: 51, kind: 'range', from: 1, to: 19, year: 2025, seconds: 119, file: 'https://raw.githubusercontent.com/ahmedro8686/tilawat/media/rec-g05.mp3' },
    { surah: 'محمد', number: 47, kind: 'range', from: 1, to: 11, year: 2025, seconds: 192, file: 'https://raw.githubusercontent.com/ahmedro8686/tilawat/media/rec-g06.mp3' },
    { surah: 'محمد', number: 47, kind: 'range', from: 12, to: 18, year: 2025, seconds: 200, file: 'https://raw.githubusercontent.com/ahmedro8686/tilawat/media/rec-g07.mp3' },
    { surah: 'البقرة', number: 2, kind: 'range', from: 39, to: 50, year: 2025, seconds: 218, file: 'https://raw.githubusercontent.com/ahmedro8686/tilawat/media/rec-g09.mp3' },
    { surah: 'البقرة', number: 2, kind: 'range', from: 243, to: 252, year: 2025, seconds: 415, file: 'https://raw.githubusercontent.com/ahmedro8686/tilawat/media/rec-g10.mp3' },
    { surah: 'آل عمران', number: 3, kind: 'range', from: 188, to: 200, year: 2025, seconds: 433, file: 'https://raw.githubusercontent.com/ahmedro8686/tilawat/media/rec-g11.mp3' },
    { surah: 'الأعراف', number: 7, kind: 'range', from: 39, to: 43, year: 2025, seconds: 183, file: 'https://raw.githubusercontent.com/ahmedro8686/tilawat/media/rec-g13.mp3' },

    { surah: 'آل عمران', number: 3, kind: 'range', from: 23, to: 28, year: 2025, seconds: 247, file: 'https://raw.githubusercontent.com/ahmedro8686/tilawat/media/rec-f02.mp3' },
    { surah: 'النور', number: 24, kind: 'range', from: 34, to: 42, year: 2025, seconds: 285, file: 'https://raw.githubusercontent.com/ahmedro8686/tilawat/media/rec-f22.mp3' },
    { surah: 'الرحمن', number: 55, kind: 'range', from: 1, to: 45, year: 2025, seconds: 428, file: 'https://raw.githubusercontent.com/ahmedro8686/tilawat/media/rec-f24.mp3' },
  ];

  var ADHAN = [
    { title: 'أذان', note: '', seconds: 236, file: 'https://raw.githubusercontent.com/ahmedro8686/tilawat/media/adhan-2026-01.mp3' },
    { title: 'أذان', note: '', seconds: 269, file: 'https://raw.githubusercontent.com/ahmedro8686/tilawat/media/adhan-2026-02.mp3' },
    { title: 'أذان', note: '', seconds: 238, file: 'audio/adhan-isha.m4a' },
    { title: 'أذان', note: '', seconds: 240, file: 'audio/adhan-2.m4a' },
    { title: 'أذان', note: '', seconds: 315, file: 'audio/adhan-3.mp3' }
  ];

  /* فيديوهات مصوّرة. لكل فيديو ملصق (poster) يظهر قبل التشغيل. */
  /* الفيديوهان ٢ و٣ صورتهما سوداء في الأصل، فملصقهما علامة الموقع.
     لتبديلهما لاحقًا: استبدل assets/video/vN.mp4 و vN.jpg بنفس الاسمين. */
  var VIDEOS = [
    { video: true, surah: 'البقرة', number: 2, kind: 'verse', from: 185, seconds: 92, file: 'assets/video/v1.mp4', poster: 'assets/video/v1.jpg' },
    { video: true, surah: 'الجاثية', number: 45, kind: 'range', from: 27, to: 31, seconds: 84, file: 'assets/video/v4.mp4', poster: 'assets/video/v4.jpg' },
    { video: true, surah: 'الزمر', number: 39, kind: 'range', from: 56, to: 59, seconds: 86, file: 'assets/video/v5.mp4', poster: 'assets/video/v5.jpg' },
    { video: true, surah: 'النجم', number: 53, kind: 'range', from: 1, to: 21, seconds: 108, file: 'https://github.com/ahmedro8686/tilawat/releases/download/audio/video-v11.mp4', poster: 'assets/video/v11.jpg' },
    { video: true, surah: 'ق', number: 50, kind: 'range', from: 16, to: 22, seconds: 148, file: 'https://github.com/ahmedro8686/tilawat/releases/download/audio/video-v13.mp4', poster: 'assets/video/v13.jpg' },
    { video: true, surah: 'الأنبياء', number: 21, kind: 'range', from: 105, to: 112, seconds: 112, file: 'assets/video/v6.mp4', poster: 'assets/video/v6.jpg' },
    { video: true, surah: 'الزمر', number: 39, kind: 'range', from: 60, to: 67, seconds: 143, file: 'https://raw.githubusercontent.com/ahmedro8686/tilawat/media/video-v16.mp4', poster: 'assets/video/v16.jpg' },
    { video: true, surah: 'الكهف', number: 18, kind: 'range', from: 46, to: 49, seconds: 103, file: 'assets/video/v7.mp4', poster: 'assets/video/v7.jpg' },
    { video: true, surah: 'الزمر', number: 39, kind: 'range', from: 53, to: 56, seconds: 122, file: 'https://raw.githubusercontent.com/ahmedro8686/tilawat/media/video-v17.mp4', poster: 'assets/video/v17.jpg' },
    { video: true, surah: 'الزمر', number: 39, kind: 'range', from: 73, to: 74, seconds: 70, file: 'https://github.com/ahmedro8686/tilawat/releases/download/audio/video-v10.mp4', poster: 'assets/video/v10.jpg' },
    { video: true, surah: 'الأعراف', number: 7, kind: 'range', from: 40, to: 43, seconds: 157, file: 'assets/video/v15.mp4', poster: 'assets/video/v15.jpg' },
    { video: true, surah: 'الفرقان', number: 25, kind: 'range', from: 21, to: 24, seconds: 60, file: 'https://github.com/ahmedro8686/tilawat/releases/download/audio/video-v12.mp4', poster: 'assets/video/v12.jpg' },
    { video: true, surah: 'الزمر', number: 39, kind: 'range', from: 53, to: 55, seconds: 76, file: 'assets/video/v8.mp4', poster: 'assets/video/v8.jpg' },
    { video: true, surah: 'القصص', number: 28, kind: 'range', from: 83, to: 88, seconds: 132, file: 'https://github.com/ahmedro8686/tilawat/releases/download/audio/video-v14.mp4', poster: 'assets/video/v14.jpg' },
    { video: true, surah: 'يونس', number: 10, kind: 'verse', from: 25, seconds: 30, file: 'assets/video/v9.mp4', poster: 'assets/video/v9.jpg' },
    { video: true, surah: 'الحديد', number: 57, kind: 'range', from: 16, to: 17, seconds: 90, file: 'assets/video/v2.mp4', poster: 'assets/video/v2-black.jpg' },
    { video: true, surah: 'البقرة', number: 2, kind: 'verse', from: 259, seconds: 84, file: 'assets/video/v3.mp4', poster: 'assets/video/v3-black.jpg' }
  ];

  var AR = '٠١٢٣٤٥٦٧٨٩';
  function ar(value) {
    return String(value).replace(/[0-9]/g, function (d) { return AR[Number(d)]; });
  }
  function clock(seconds) {
    var total = Math.max(0, Math.floor(seconds || 0));
    var minutes = Math.floor(total / 60);
    return ar(minutes) + ':' + ar(String(total % 60).padStart(2, '0'));
  }
  function titleOf(track) {
    return track.title || ('سورة ' + track.surah);
  }
  function noteOf(track) {
    if (track.note) return track.note;
    if (track.kind === 'verse') return 'من الآية ' + ar(track.from);
    if (track.kind === 'range') return 'الآيات ' + ar(track.from) + ' إلى ' + ar(track.to);
    if (track.kind === 'surah') return 'السورة ' + ar(track.number);
    return '';
  }
  function fileName(track) {
    var note = noteOf(track);
    var ext = track.file.split('.').pop() || 'mp3';
    var tail = note && track.kind !== 'surah' ? ' - ' + note : '';
    return titleOf(track) + tail + '.' + ext;
  }

  /* رابط ثابت لكل تلاوة: #/t/<اسم الملف> — يفتح الصفحة على نفس التلاوة. */
  var SHARE_BASE = 'https://ahmedro8686.github.io/tilawat/';
  function slugOf(track) {
    return (track.file.split('/').pop() || '').replace(/\.[^.]+$/, '');
  }
  function shareUrl(track) {
    return SHARE_BASE + (track.video ? 'v/' : 't/') + encodeURIComponent(slugOf(track)) + '.html';
  }
  function shareTitle(track) {
    var note = noteOf(track);
    return titleOf(track) + (note ? ' - ' + note : '') + ' - ' + RECITER;
  }

var FULL = [
    { surah: 'الفاتحة', number: 1, kind: 'surah', seconds: 50, file: 'https://github.com/ahmedro8686/tilawat/releases/download/audio/s001-1-7.mp3' },
    { surah: 'آل عمران', number: 3, kind: 'surah', seconds: 4155, file: 'https://github.com/ahmedro8686/tilawat/releases/download/audio/s003-1-200.mp3' },
    { surah: 'النساء', number: 4, kind: 'surah', seconds: 4355, file: 'https://github.com/ahmedro8686/tilawat/releases/download/audio/s004-1-176.mp3' },
    { surah: 'المائدة', number: 5, kind: 'surah', seconds: 3372, file: 'https://github.com/ahmedro8686/tilawat/releases/download/audio/s005-1-120.mp3' },
    { surah: 'الأنعام', number: 6, kind: 'surah', seconds: 3660, file: 'https://github.com/ahmedro8686/tilawat/releases/download/audio/s006-1-165.mp3' },
    { surah: 'الأعراف', number: 7, kind: 'surah', seconds: 4160, file: 'audio/s007-1-206.mp3' },
    { surah: 'الأنفال', number: 8, kind: 'surah', seconds: 1721, file: 'https://github.com/ahmedro8686/tilawat/releases/download/audio/s008-1-75.mp3' },
    { surah: 'التوبة', number: 9, kind: 'surah', seconds: 3254, file: 'audio/s009-1-129.mp3' },
    { surah: 'يونس', number: 10, kind: 'surah', seconds: 2006, file: 'audio/s010-1-109.mp3' },
    { surah: 'هود', number: 11, kind: 'surah', seconds: 2005, file: 'https://github.com/ahmedro8686/tilawat/releases/download/audio/s011-1-123.mp3' },
    { surah: 'يوسف', number: 12, kind: 'surah', seconds: 2370, file: 'https://github.com/ahmedro8686/tilawat/releases/download/audio/s012-1-111.mp3' },
    { surah: 'الرعد', number: 13, kind: 'surah', seconds: 1259, file: 'audio/s013-1-43.mp3' },
    { surah: 'إبراهيم', number: 14, kind: 'surah', seconds: 1331, file: 'https://github.com/ahmedro8686/tilawat/releases/download/audio/s014-1-52.mp3' },
    { surah: 'الحجر', number: 15, kind: 'surah', seconds: 733, file: 'https://github.com/ahmedro8686/tilawat/releases/download/audio/s015-1-99.mp3' },
    { surah: 'النحل', number: 16, kind: 'surah', seconds: 2061, file: 'https://github.com/ahmedro8686/tilawat/releases/download/audio/s016-1-128.mp3' },
    { surah: 'الإسراء', number: 17, kind: 'surah', seconds: 1995, file: 'https://github.com/ahmedro8686/tilawat/releases/download/audio/s017-1-111.mp3' },
    { surah: 'الكهف', number: 18, kind: 'surah', seconds: 1728, file: 'https://github.com/ahmedro8686/tilawat/releases/download/audio/s018-1-110.mp3' },
    { surah: 'مريم', number: 19, kind: 'surah', seconds: 1234, file: 'https://github.com/ahmedro8686/tilawat/releases/download/audio/s019-1-98.mp3' },
    { surah: 'طه', number: 20, kind: 'surah', seconds: 1894, file: 'https://github.com/ahmedro8686/tilawat/releases/download/audio/s020-1-135.mp3' },
    { surah: 'الأنبياء', number: 21, kind: 'surah', seconds: 1586, file: 'https://github.com/ahmedro8686/tilawat/releases/download/audio/s021-1-112.mp3' },
    { surah: 'الحج', number: 22, kind: 'surah', seconds: 1508, file: 'audio/s022-1-78.mp3' },
    { surah: 'المؤمنون', number: 23, kind: 'surah', seconds: 1432, file: 'audio/s023-1-118.mp3' },
    { surah: 'النور', number: 24, kind: 'surah', seconds: 1665, file: 'audio/s024-1-64.mp3' },
    { surah: 'الفرقان', number: 25, kind: 'surah', seconds: 1207, file: 'audio/s025-1-77.mp3' },
    { surah: 'النمل', number: 27, kind: 'surah', seconds: 1761, file: 'https://github.com/ahmedro8686/tilawat/releases/download/audio/s027-1-93.mp3' },
    { surah: 'العنكبوت', number: 29, kind: 'surah', seconds: 1395, file: 'https://github.com/ahmedro8686/tilawat/releases/download/audio/s029-1-69.mp3' },
    { surah: 'الروم', number: 30, kind: 'surah', seconds: 1160, file: 'https://github.com/ahmedro8686/tilawat/releases/download/audio/s030-1-60.mp3' },
    { surah: 'لقمان', number: 31, kind: 'surah', seconds: 744, file: 'https://github.com/ahmedro8686/tilawat/releases/download/audio/s031-1-34.mp3' },
    { surah: 'السجدة', number: 32, kind: 'surah', seconds: 460, file: 'audio/s032-1-30.mp3' },
    { surah: 'الأحزاب', number: 33, kind: 'surah', seconds: 1031, file: 'audio/s033-1-73.mp3' },
    { surah: 'فاطر', number: 35, kind: 'surah', seconds: 1053, file: 'audio/s035-1-45.mp3' },
    { surah: 'يس', number: 36, kind: 'surah', seconds: 970, file: 'audio/s036-1-83.mp3' },
    { surah: 'الصافات', number: 37, kind: 'surah', seconds: 1462, file: 'https://github.com/ahmedro8686/tilawat/releases/download/audio/s037-1-182.mp3' },
    { surah: 'الزمر', number: 39, kind: 'surah', seconds: 1743, file: 'https://github.com/ahmedro8686/tilawat/releases/download/audio/s039-1-75.mp3' },
    { surah: 'غافر', number: 40, kind: 'surah', seconds: 1707, file: 'audio/s040-1-85.mp3' },
    { surah: 'الشورى', number: 42, kind: 'surah', seconds: 1222, file: 'https://github.com/ahmedro8686/tilawat/releases/download/audio/s042-1-53.mp3' },
    { surah: 'الدخان', number: 44, kind: 'surah', seconds: 545, file: 'audio/s044-1-59.mp3' },
    { surah: 'الأحقاف', number: 46, kind: 'surah', seconds: 814, file: 'https://github.com/ahmedro8686/tilawat/releases/download/audio/s046-1-35.mp3' },
    { surah: 'ق', number: 50, kind: 'surah', seconds: 680, file: 'audio/s050-1-45.mp3' },
    { surah: 'الذاريات', number: 51, kind: 'surah', seconds: 547, file: 'audio/s051-1-60.mp3' },
    { surah: 'الطور', number: 52, kind: 'surah', seconds: 474, file: 'audio/s052-1-49.mp3' },
    { surah: 'الرحمن', number: 55, kind: 'surah', seconds: 753, file: 'audio/s055-1-78.mp3' },
    { surah: 'الصف', number: 61, kind: 'surah', seconds: 308, file: 'audio/s061-1-14.mp3' },
    { surah: 'الجمعة', number: 62, kind: 'surah', seconds: 246, file: 'https://github.com/ahmedro8686/tilawat/releases/download/audio/s062-1-11.mp3' },
    { surah: 'القلم', number: 68, kind: 'surah', seconds: 488, file: 'audio/s068-1-52.mp3' },
    { surah: 'الحاقة', number: 69, kind: 'surah', seconds: 415, file: 'audio/s069-1-52.mp3' },
    { surah: 'نوح', number: 71, kind: 'surah', seconds: 294, file: 'audio/s071-1-28.mp3' },
    { surah: 'القيامة', number: 75, kind: 'surah', seconds: 252, file: 'audio/s075-1-40.mp3' },
    { surah: 'الإنسان', number: 76, kind: 'surah', seconds: 330, file: 'audio/s076-1-31.mp3' },
    { surah: 'عبس', number: 80, kind: 'surah', seconds: 246, file: 'audio/s080-1-42.mp3' },
    { surah: 'الانفطار', number: 82, kind: 'surah', seconds: 117, file: 'audio/s082-1-19.mp3' },
    { surah: 'البروج', number: 85, kind: 'surah', seconds: 243, file: 'audio/s085-1-22.mp3' },
    { surah: 'الطارق', number: 86, kind: 'surah', seconds: 97, file: 'audio/s086-1-17.mp3' },
    { surah: 'الأعلى', number: 87, kind: 'surah', seconds: 95, file: 'audio/s087-1-19.mp3' },
    { surah: 'الفجر', number: 89, kind: 'surah', seconds: 222, file: 'audio/s089-1-30.mp3' },
    { surah: 'البلد', number: 90, kind: 'surah', seconds: 113, file: 'audio/s090-1-20.mp3' },
    { surah: 'الشمس', number: 91, kind: 'surah', seconds: 69, file: 'audio/s091-1-15.mp3' },
    { surah: 'الضحى', number: 93, kind: 'surah', seconds: 67, file: 'audio/s093-1-11.mp3' },
    { surah: 'الشرح', number: 94, kind: 'surah', seconds: 37, file: 'audio/s094-1-8.mp3' },
    { surah: 'التين', number: 95, kind: 'surah', seconds: 51, file: 'audio/s095-1-8.mp3' },
    { surah: 'القدر', number: 97, kind: 'surah', seconds: 40, file: 'audio/s097-1-5.mp3' },
    { surah: 'الزلزلة', number: 99, kind: 'surah', seconds: 57, file: 'audio/s099-1-8.mp3' },
    { surah: 'القارعة', number: 101, kind: 'surah', seconds: 58, file: 'audio/s101-1-11.mp3' },
    { surah: 'التكاثر', number: 102, kind: 'surah', seconds: 52, file: 'audio/s102-1-8.mp3' },
    { surah: 'قريش', number: 106, kind: 'surah', seconds: 30, file: 'audio/s106-1-4.mp3' },
    { surah: 'الماعون', number: 107, kind: 'surah', seconds: 40, file: 'audio/s107-1-7.mp3' },
    { surah: 'الكوثر', number: 108, kind: 'surah', seconds: 18, file: 'audio/s108-1-3.mp3' },
    { surah: 'الكافرون', number: 109, kind: 'surah', seconds: 36, file: 'audio/s109-1-6.mp3' },
    { surah: 'النصر', number: 110, kind: 'surah', seconds: 28, file: 'audio/s110-1-3.mp3' },
    { surah: 'الإخلاص', number: 112, kind: 'surah', seconds: 16, file: 'audio/s112-1-4.mp3' },
  ];

    // البلايستات: كل بلايست له اسم وعنوان، وإما قائمة تلاوات أو رسالة «قريبًا».
  var PLAYLISTS = [
    { id: 'rawae', name: 'الروائع', heading: 'التلاوات', tracks: TRACKS },
    { id: 'videos', name: 'الفيديوهات', heading: 'الفيديوهات', unit: 'فيديو', tracks: VIDEOS },
    { id: 'full', name: 'السور الكاملة', heading: 'السور الكاملة', unit: 'سورة', tracks: FULL },
    { id: 'adhan', name: 'الأذان', heading: 'الأذان', unit: 'أذان', tracks: ADHAN }
  ];
  var active = PLAYLISTS[0];

  var grid = document.getElementById('grid');
  var empty = document.getElementById('empty');
  var count = document.getElementById('count');
  var search = document.getElementById('search');
  var heroPlay = document.getElementById('hero-play');
  var sectionTitle = document.getElementById('section-title');
  var searchBox = document.getElementById('search-box');
  var panel = document.getElementById('library-panel');
  var library = document.getElementById('library');
  var soon = document.getElementById('soon');
  var soonText = document.getElementById('soon-text');
  var toast = document.getElementById('toast');
  var toastTimer = 0;

  /* رسالة قصيرة تحت، للكلام اللي مالوش مكان في الصفحة (زي محاولة تشغيل من غير نت). */
  function showToast(text) {
    if (!toast) return;
    toast.textContent = text;
    toast.hidden = false;
    toast.classList.add('is-on');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      toast.classList.remove('is-on');
      toast.hidden = true;
    }, 7000);
  }

  var OFFLINE_AUDIO = 'التلاوة محتاجة إنترنت. نزّلها وانت متصل، وبعدها تشتغل من غير نت.';
  var OFFLINE_VIDEO = 'الفيديو محتاج إنترنت. نزّله وانت متصل، وبعدها يتشاف من غير نت.';
  function connected() { return navigator.onLine !== false; }

  var player = document.getElementById('player');
  var audio = document.getElementById('audio');
  var plTitle = document.getElementById('pl-title');
  var plRange = document.getElementById('pl-range');
  var plStatus = document.getElementById('pl-status');
  var plCur = document.getElementById('pl-cur');
  var plDur = document.getElementById('pl-dur');
  var plSeek = document.getElementById('pl-seek');
  var plToggle = document.getElementById('pl-toggle');
  var plPrev = document.getElementById('pl-prev');
  var plNext = document.getElementById('pl-next');
  var plShuffle = document.getElementById('pl-shuffle');
  var plRepeat = document.getElementById('pl-repeat');
  var plDl = document.getElementById('pl-dl');
  var plClose = document.getElementById('pl-close');

  var current = -1;
  var queue = [];
  var cards = [];
  var seeking = false;

  /* ---------- تصفية السنوات في الروائع ---------- */
  var yearFilter = document.getElementById('year-filter');
  var yearList = document.getElementById('year-list');
  var yearBar = document.getElementById('year-bar');
  var yearChip = document.getElementById('year-chip');
  var yearBack = document.getElementById('year-back');
  var yearNote = document.getElementById('year-note');

  /* ملاحظة لكل سنة على حدة. لإضافة ملاحظة: اكتب السنة والنص. للحذف: امسح السطر. */
  var YEAR_NOTES = {};

  /* سنوات بتظهر كبطاقة قبل ما تنزل تلاواتها، ولمن تفتحها تظهر الرسالة بدل قائمة فاضية.
     أول ما تنزل تلاوة من السنة دي في TRACKS بتتحول لقائمة عادية لوحدها. */
  var YEAR_SOON = {
    2024: 'قريبًا إن شاء الله'
  };

  function yearOf(track) { return track.year || 2026; }

  function yearCounts(tracks) {
    var map = {};
    tracks.forEach(function (t) { var y = yearOf(t); map[y] = (map[y] || 0) + 1; });
    Object.keys(YEAR_SOON).forEach(function (y) { if (!map[y]) map[y] = 0; });
    return Object.keys(map).map(Number).sort(function (a, b) { return b - a; }).map(function (y) {
      return { year: y, count: map[y] };
    });
  }

  function newestYear() {
    var years = yearCounts(TRACKS);
    return years.length ? years[0].year : 2026;
  }

  function showYears(picked) {
    var years = yearCounts(picked.tracks || []);
    yearList.innerHTML = years.map(function (item) {
      return '<button type="button" class="year-card" data-year="' + item.year + '">' +
        '<span class="year-num">' + ar(item.year) + '</span>' +
        '<span class="year-count">' + (item.count ? ar(item.count) + ' تلاوة' : (YEAR_SOON[item.year] || 'قريبًا إن شاء الله')) + '</span></button>';
    }).join('');
    yearFilter.hidden = false;
    yearBar.hidden = true;
    yearNote.hidden = true;
    grid.hidden = true;
    searchBox.hidden = true;
    soon.hidden = true;
    count.hidden = false;
    count.textContent = ar((picked.tracks || []).length) + ' ' + (picked.unit || 'تلاوة');
  }

  function openYear(year, opts) {
    var picked = null;
    PLAYLISTS.forEach(function (item) { if (item.id === 'rawae') picked = item; });
    if (!picked) return;
    var tracks = (picked.tracks || []).filter(function (t) { return yearOf(t) === year; })
      .sort(function (a, b) {
        return (a.number - b.number) || ((a.from || 0) - (b.from || 0)) || ((a.to || 0) - (b.to || 0));
      });
    active = { id: picked.id, heading: picked.heading, unit: picked.unit, tracks: tracks };
    yearFilter.hidden = true;
    yearBar.hidden = false;
    yearChip.textContent = 'سنة ' + ar(year);
    var note = YEAR_NOTES[year] || '';
    yearNote.textContent = note;
    yearNote.hidden = !note;
    var soonMsg = tracks.length ? '' : (YEAR_SOON[year] || '');
    grid.hidden = !!soonMsg;
    searchBox.hidden = !!soonMsg;
    count.hidden = !!soonMsg;
    count.textContent = soonMsg ? '' : ar(tracks.length) + ' تلاوة';
    soon.hidden = !soonMsg;
    soonText.textContent = soonMsg;
    empty.hidden = true;
    search.value = '';
    queue.length = 0;
    shuffleBag = [];
    render();
    if (!(opts && opts.noScroll) && library.scrollIntoView) {
      library.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }

  yearList.addEventListener('click', function (event) {
    var btn = event.target.closest('[data-year]');
    if (btn) openYear(Number(btn.getAttribute('data-year')));
  });

  yearBack.addEventListener('click', function () { setPlaylist('rawae'); });

  /* ---------- بناء البطاقات ---------- */
  function buildCard(track, index) {
    var card = document.createElement('article');
    card.className = 'card' + (track.video ? ' is-video' : '');
    if (track.video) {
      var thumb = document.createElement('img');
      thumb.className = 'card-thumb';
      thumb.src = mediaUrl(track.poster);
      thumb.alt = '';
      thumb.loading = 'lazy';
      thumb.width = 480; thumb.height = 848;
      card.appendChild(thumb);
    }

    var top = document.createElement('div');
    top.className = 'card-top';

    var title = document.createElement('h3');
    title.className = 'card-title';
    title.textContent = titleOf(track);

    var button = document.createElement('button');
    button.type = 'button';
    button.className = 'card-play';
    button.setAttribute('aria-label', 'تشغيل ' + titleOf(track));
    button.innerHTML =
      '<svg class="ico-play" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M8 5.5v13l10.5-6.5z"/></svg>' +
      '<span class="eq" aria-hidden="true"><i></i><i></i><i></i></span>';
    button.querySelector('.eq').style.display = 'none';
    button.addEventListener('click', function () {
      if (track.video) { openVideo(index); return; }
      if (current === index) toggle();
      else play(index);
    });

    top.appendChild(title);
    top.appendChild(button);

    var range = null;
    var note = noteOf(track);
    if (note) {
      range = document.createElement('p');
      range.className = 'card-range';
      range.textContent = note;
    }

    var foot = document.createElement('div');
    foot.className = 'card-foot';

    var time = document.createElement('span');
    time.className = 'card-time';
    time.textContent = clock(track.seconds);

    var dl = document.createElement('a');
    dl.className = 'card-dl';
    dl.href = mediaUrl(track.file);
    dl.setAttribute('download', fileName(track));
    dl.innerHTML =
      '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M12 4v9m0 0 3.5-3.5M12 13 8.5 9.5M5 17.5h14"/></svg>' +
      '<span>تحميل</span>';

    var queued = document.createElement('button');
    queued.type = 'button';
    queued.className = 'card-next';
    queued.setAttribute('aria-label', 'شغّلها بعد الحالية: ' + titleOf(track));
    queued.innerHTML =
      '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M4 7h8M4 12h8M4 17h5"/><path d="M15.5 9.2v5.6l4.6-2.8z"/></svg>' +
      '<span>التالي</span>';
    queued.addEventListener('click', function () { queueTrack(index, queued); });

    var share = document.createElement('button');
    share.type = 'button';
    share.className = 'card-share';
    share.setAttribute('aria-label', 'مشاركة ' + titleOf(track));
    share.setAttribute('aria-expanded', 'false');
    share.innerHTML =
      '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M12 4v9m0 0 3.4-3.4M12 13 8.6 9.6"/><path d="M5.5 13.5V19h13v-5.5"/></svg>' +
      '<span>مشاركة</span>';

    var shareRow = document.createElement('div');
    shareRow.className = 'share-row';
    shareRow.hidden = true;
    var trackUrl = shareUrl(track);
    var trackText = shareTitle(track);
    [
      { label: 'واتساب', href: 'https://wa.me/?text=' + encodeURIComponent(trackText + ' ' + trackUrl) },
      { label: 'تلجرام', href: 'https://t.me/share/url?url=' + encodeURIComponent(trackUrl) + '&text=' + encodeURIComponent(trackText) },
      { label: 'فيسبوك', href: 'https://www.facebook.com/sharer/sharer.php?u=' + encodeURIComponent(trackUrl) }
    ].forEach(function (item) {
      var link = document.createElement('a');
      link.className = 'share-link';
      link.href = item.href;
      link.target = '_blank';
      link.rel = 'noopener';
      link.textContent = item.label;
      shareRow.appendChild(link);
    });
    share.addEventListener('click', function () {
      shareRow.hidden = !shareRow.hidden;
      share.setAttribute('aria-expanded', String(!shareRow.hidden));
    });

    var actions = document.createElement('div');
    actions.className = 'card-actions';
    actions.appendChild(queued);
    actions.appendChild(share);
    actions.appendChild(dl);

    foot.appendChild(time);
    foot.appendChild(actions);

    card.appendChild(top);
    if (range) card.appendChild(range);
    card.appendChild(foot);
    card.appendChild(shareRow);

    return { el: card, button: button };
  }

  function render() {
    grid.innerHTML = '';
    cards = [];
    var tracks = active.tracks || [];
    if (tracks.length) {
      cards = tracks.map(function (track, index) {
        var built = buildCard(track, index);
        grid.appendChild(built.el);
        return built;
      });
    }
    paint();
  }

  /* ---------- البلايستات ---------- */
  function setPlaylist(id, opts) {
    var picked = null;
    PLAYLISTS.forEach(function (item) { if (item.id === id) picked = item; });
    if (!picked) return;
    active = picked;

    var tracks = picked.tracks || [];
    var hasTracks = tracks.length > 0;

    library.hidden = false;
    panel.setAttribute('aria-label', picked.heading);
    sectionTitle.textContent = picked.heading;
    count.hidden = !hasTracks;
    count.textContent = hasTracks ? ar(tracks.length) + ' ' + (picked.unit || 'تلاوة') : '';
    searchBox.hidden = !hasTracks;
    search.setAttribute('placeholder', picked.id === 'rawae' ? 'ابحث باسم السورة' : 'ابحث');
    grid.hidden = !hasTracks;
    empty.hidden = true;
    soon.hidden = hasTracks;
    soonText.textContent = hasTracks ? '' : picked.soon;
    search.value = '';

    var cardMeta = document.querySelector('[data-open-playlist="' + picked.id + '"] [data-card-meta]');
    if (cardMeta) cardMeta.textContent = ar(tracks.length) + ' ' + (picked.unit || 'تلاوة');
    queue.length = 0;
    shuffleBag = [];

    if (picked.id === 'rawae') {
      showYears(picked);
    } else {
      yearFilter.hidden = true;
      yearBar.hidden = true;
      yearNote.hidden = true;
      render();
    }

    if (!(opts && opts.noScroll) && library.scrollIntoView) {
      library.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }

  /* ---------- حالة الأزرار ---------- */
  function paint() {
    var playing = current >= 0 && !audio.paused;
    cards.forEach(function (card, index) {
      var isCurrent = index === current;
      card.el.classList.toggle('is-current', isCurrent);
      var icon = card.button.querySelector('.ico-play');
      var eq = card.button.querySelector('.eq');
      icon.style.display = isCurrent && playing ? 'none' : '';
      eq.style.display = isCurrent && playing ? 'flex' : 'none';
      card.button.setAttribute('aria-label',
        (isCurrent && playing ? 'إيقاف مؤقت لـ' : 'تشغيل ') + titleOf(active.tracks[index]));
    });
    player.classList.toggle('is-playing', playing);
    plToggle.setAttribute('aria-label', playing ? 'إيقاف مؤقت' : 'تشغيل');
  }

  /* ---------- التشغيل ---------- */
  function play(index) {
    var track = (active.tracks || [])[index];
    if (!track) return;
    if (!connected()) { showToast(OFFLINE_AUDIO); return; }
    current = index;

    plStatus.textContent = '';
    player.hidden = false;
    document.body.classList.add('has-player');
    plTitle.textContent = titleOf(track);
    plRange.textContent = noteOf(track);
    plDl.href = mediaUrl(track.file);
    plDl.setAttribute('download', fileName(track));
    plDur.textContent = clock(track.seconds);
    plCur.textContent = '٠:٠٠';
    plSeek.value = 0;
    plSeek.style.setProperty('--fill', '0%');

    if ('mediaSession' in navigator && window.MediaMetadata) {
      navigator.mediaSession.metadata = new MediaMetadata({
        title: titleOf(track),
        artist: RECITER,
        album: noteOf(track)
      });
    }

    if (!isMushafRoute(location.hash)) {
      try {
        if (document.body.hasAttribute('data-rec')) {
          history.replaceState(null, '', ROOT + 't/' + encodeURIComponent(slugOf(track)) + '.html');
        } else {
          history.replaceState(null, '', '#/t/' + encodeURIComponent(slugOf(track)));
        }
      } catch (error) { /* لا يهم */ }
    }

    audio.src = mediaUrl(track.file);
    var started = audio.play();
    if (started && typeof started.catch === 'function') {
      started.catch(function () { plStatus.textContent = 'تعذّر بدء التشغيل، جرّب مرة أخرى.'; });
    }
    paint();
  }

  /* تحميل تلاوة في المشغّل من غير تشغيل تلقائي ولا تغيير للرابط.
     بتُستخدم في صفحات التلاوة المستقلة (t/<slug>.html). */
  function loadQuiet(index) {
    var track = (active.tracks || [])[index];
    if (!track) return;
    current = index;
    plStatus.textContent = 'اضغط تشغيل للاستماع.';
    player.hidden = false;
    document.body.classList.add('has-player');
    plTitle.textContent = titleOf(track);
    plRange.textContent = noteOf(track);
    plDl.href = mediaUrl(track.file);
    plDl.setAttribute('download', fileName(track));
    plDur.textContent = clock(track.seconds);
    plCur.textContent = '٠:٠٠';
    plSeek.value = 0;
    plSeek.style.setProperty('--fill', '0%');
    if ('mediaSession' in navigator && window.MediaMetadata) {
      navigator.mediaSession.metadata = new MediaMetadata({
        title: titleOf(track),
        artist: RECITER,
        album: noteOf(track)
      });
    }
    audio.src = mediaUrl(track.file);
    audio.preload = 'metadata';
    paint();
  }

  /* صفحات التلاوة المستقلة: كل تلاوة لها ملف HTML حقيقي، والصفحة بتفتح
     على تلاوتها جاهزة للاستماع، من غير تشغيل تلقائي ومن غير ما نلمس الهاش. */
  function openStandalone() {
    var slug = document.body.getAttribute('data-rec');
    if (!slug) return false;
    var isVideo = document.body.getAttribute('data-rec-kind') === 'v';
    for (var p = 0; p < PLAYLISTS.length; p++) {
      var list = PLAYLISTS[p].tracks || [];
      for (var i = 0; i < list.length; i++) {
        if (slugOf(list[i]) !== slug) continue;
        if (!!list[i].video !== isVideo) continue;
        setPlaylist(PLAYLISTS[p].id, { noScroll: true });
        if (!isVideo && PLAYLISTS[p].id === 'rawae') {
          openYear(yearOf(list[i]), { noScroll: true });
          var moved = active.tracks.indexOf(list[i]);
          if (moved >= 0) i = moved;
        }
        if (!isVideo) loadQuiet(i);
        var target = cards[i] && cards[i].el;
        if (target && target.scrollIntoView) {
          requestAnimationFrame(function () {
            target.scrollIntoView({ block: 'center', behavior: 'instant' });
          });
        }
        return true;
      }
    }
    return false;
  }

  function toggle() {
    if (current < 0) return play(0);
    if (audio.paused) {
      var started = audio.play();
      if (started && typeof started.catch === 'function') {
        started.catch(function () { plStatus.textContent = 'تعذّر بدء التشغيل، جرّب مرة أخرى.'; });
      }
    } else {
      audio.pause();
    }
  }

  function queueTrack(index, button) {
    var tracks = active.tracks || [];
    if (index === current || !tracks[index]) return;
    if (queue.indexOf(index) !== -1) return;
    queue.push(index);
    if (button) button.classList.add('is-queued');
    plStatus.textContent = 'التالي: ' + titleOf(tracks[index]);
  }

  function takeQueued() {
    if (!queue.length) return -1;
    var index = queue.shift();
    if (cards[index]) {
      var button = cards[index].el.querySelector('.card-next');
      if (button) button.classList.remove('is-queued');
    }
    return index;
  }

  /* ترتيب عشوائي: كومة عشوائية من كل التلاوات، بدون تكرار. */
  var shuffled = false;
  var shuffleBag = [];
  function buildBag(except) {
    var tracks = active.tracks || [];
    shuffleBag = [];
    for (var i = 0; i < tracks.length; i++) if (i !== except) shuffleBag.push(i);
    for (var j = shuffleBag.length - 1; j > 0; j--) {
      var k = Math.floor(Math.random() * (j + 1));
      var tmp = shuffleBag[j];
      shuffleBag[j] = shuffleBag[k];
      shuffleBag[k] = tmp;
    }
  }
  function nextShuffled() {
    if (!shuffleBag.length) buildBag(current);
    return shuffleBag.length ? shuffleBag.shift() : -1;
  }

  function step(delta) {
    var tracks = active.tracks || [];
    if (!tracks.length) return;
    if (delta > 0) {
      var queued = takeQueued();
      if (queued >= 0) return play(queued);
    }
    if (current < 0) return play(0);
    if (shuffled && delta > 0) {
      var pick = nextShuffled();
      if (pick >= 0) return play(pick);
    }
    var next = current + delta;
    if (next < 0) next = tracks.length - 1;
    if (next >= tracks.length) next = 0;
    play(next);
  }

  /* ---------- المشغّل ---------- */
  plToggle.addEventListener('click', toggle);
  plPrev.addEventListener('click', function () { step(-1); });
  /* ---------- مشغّل الفيديو ---------- */
  var vmodal = document.getElementById('vmodal');
  var vmodalBack = document.getElementById('vmodal-back');
  var video = document.getElementById('video');
  var vTitle = document.getElementById('v-title');
  var vRange = document.getElementById('v-range');
  var vShare = document.getElementById('v-share');
  var vClose = document.getElementById('v-close');

  function fillShare(container, track) {
    container.innerHTML = '';
    var url = shareUrl(track);
    var text = shareTitle(track);
    [
      { label: 'واتساب', href: 'https://wa.me/?text=' + encodeURIComponent(text + ' ' + url) },
      { label: 'تلجرام', href: 'https://t.me/share/url?url=' + encodeURIComponent(url) + '&text=' + encodeURIComponent(text) },
      { label: 'فيسبوك', href: 'https://www.facebook.com/sharer/sharer.php?u=' + encodeURIComponent(url) }
    ].forEach(function (item) {
      var link = document.createElement('a');
      link.className = 'share-link';
      link.href = item.href;
      link.target = '_blank';
      link.rel = 'noopener';
      link.textContent = item.label;
      container.appendChild(link);
    });
  }

  function openVideo(index) {
    var track = (active.tracks || [])[index];
    if (!track || !track.video) return;
    if (!connected()) { showToast(OFFLINE_VIDEO); return; }
    vTitle.textContent = titleOf(track);
    vRange.textContent = noteOf(track);
    video.poster = mediaUrl(track.poster || '');
    video.src = mediaUrl(track.file);
    fillShare(vShare, track);
    vmodal.hidden = false;
    document.body.classList.add('has-video');
    try {
      if (document.body.hasAttribute('data-rec')) {
        history.replaceState(null, '', ROOT + 'v/' + encodeURIComponent(slugOf(track)) + '.html');
      } else {
        history.replaceState(null, '', '#/v/' + encodeURIComponent(slugOf(track)));
      }
    } catch (error) { /* لا يهم */ }
  }

  function closeVideo() {
    video.pause();
    video.removeAttribute('src');
    video.load();
    vmodal.hidden = true;
    document.body.classList.remove('has-video');
  }

  vClose.addEventListener('click', closeVideo);
  vmodalBack.addEventListener('click', closeVideo);
  document.addEventListener('keydown', function (event) {
    if (event.key === 'Escape' && !vmodal.hidden) closeVideo();
  });

  plNext.addEventListener('click', function () { step(1); });
  plShuffle.addEventListener('click', function () {
    shuffled = !shuffled;
    plShuffle.setAttribute('aria-pressed', String(shuffled));
    shuffleBag = [];
    if (shuffled) buildBag(current);
    plStatus.textContent = shuffled ? 'ترتيب عشوائي' : 'الترتيب الأصلي';
  });

  /* تكرار التلاوة الحالية: تفضل تعيد نفس التلاوة ومتنتقلش للي بعدها */
  var repeating = false;
  try { repeating = localStorage.getItem('talawat-repeat') === '1'; } catch (error) { /* التخزين غير متاح */ }
  function paintRepeat() {
    plRepeat.setAttribute('aria-pressed', String(repeating));
    plRepeat.setAttribute('aria-label', repeating ? 'إيقاف تكرار التلاوة' : 'تكرار التلاوة الحالية');
  }
  paintRepeat();
  plRepeat.addEventListener('click', function () {
    repeating = !repeating;
    try { localStorage.setItem('talawat-repeat', repeating ? '1' : '0'); } catch (error) { /* التخزين غير متاح */ }
    paintRepeat();
    plStatus.textContent = repeating ? 'تكرار التلاوة الحالية' : '';
  });
  plClose.addEventListener('click', function () {
    audio.pause();
    audio.removeAttribute('src');
    audio.load();
    player.hidden = true;
    document.body.classList.remove('has-player');
    current = -1;
    paint();
  });

  audio.addEventListener('play', function () {
    plStatus.textContent = '';
    paint();
  });
  audio.addEventListener('pause', paint);
  audio.addEventListener('ended', function () {
    if (repeating && current >= 0) {
      audio.currentTime = 0;
      var again = audio.play();
      if (again && typeof again.catch === 'function') again.catch(function () { /* تجاهل */ });
      paint();
      return;
    }
    step(1);
  });
  audio.addEventListener('error', function () {
    if (current < 0) return;
    if (!connected()) { showToast(OFFLINE_AUDIO); plStatus.textContent = ''; return; }
    plStatus.textContent = 'تعذّر تشغيل هذا الملف.';
  });

  audio.addEventListener('timeupdate', function () {
    if (seeking) return;
    var duration = audio.duration;
    if (!isFinite(duration) || duration <= 0) return;
    var ratio = audio.currentTime / duration;
    plSeek.value = Math.round(ratio * 1000);
    plSeek.style.setProperty('--fill', (ratio * 100).toFixed(2) + '%');
    plCur.textContent = clock(audio.currentTime);
  });

  plSeek.addEventListener('input', function () {
    seeking = true;
    var ratio = Number(plSeek.value) / 1000;
    plSeek.style.setProperty('--fill', (ratio * 100).toFixed(2) + '%');
    var duration = audio.duration;
    if (isFinite(duration) && duration > 0) plCur.textContent = clock(ratio * duration);
  });
  plSeek.addEventListener('change', function () {
    var duration = audio.duration;
    if (isFinite(duration) && duration > 0) audio.currentTime = (Number(plSeek.value) / 1000) * duration;
    seeking = false;
  });

  if ('mediaSession' in navigator) {
    try {
      navigator.mediaSession.setActionHandler('play', function () { toggle(); });
      navigator.mediaSession.setActionHandler('pause', function () { audio.pause(); });
      navigator.mediaSession.setActionHandler('previoustrack', function () { step(-1); });
      navigator.mediaSession.setActionHandler('nexttrack', function () { step(1); });
    } catch (error) { /* المتصفح لا يدعم بعض الأوامر */ }
  }

  /* ---------- البحث ---------- */
  function normalize(text) {
    return String(text)
      .replace(/[\u064B-\u0652\u0670\u0640]/g, '')
      .replace(/[أإآٱ]/g, 'ا')
      .replace(/ى/g, 'ي')
      .replace(/ة/g, 'ه')
      .replace(/^سور[هة]\s+/, '')
      .trim();
  }
  search.addEventListener('input', function () {
    var query = normalize(search.value);
    var shown = 0;
    cards.forEach(function (card, index) {
      var hit = !query || normalize(titleOf(active.tracks[index])).indexOf(query) !== -1;
      card.el.hidden = !hit;
      if (hit) shown += 1;
    });
    empty.hidden = shown !== 0;
  });

  /* ---------- المظهر ---------- */
  var THEMES = ['paper', 'olive', 'night'];
  var themeButtons = Array.prototype.slice.call(document.querySelectorAll('[data-theme-btn]'));
  var META_COLORS = { paper: '#f4ecdd', olive: '#0f2721', night: '#0d0e12' };

  function applyTheme(name) {
    if (THEMES.indexOf(name) === -1) name = 'paper';
    document.documentElement.setAttribute('data-theme', name);
    themeButtons.forEach(function (button) {
      button.setAttribute('aria-pressed', String(button.getAttribute('data-theme-btn') === name));
    });
    var meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', META_COLORS[name]);
    try { localStorage.setItem('talawat-theme', name); } catch (error) { /* التخزين غير متاح */ }
  }

  // رابط بمتغيّر ?theme=night يفتح الصفحة بالمظهر المطلوب، ويُحفظ بعدها على الجهاز.
  var wanted = 'paper';
  try { wanted = new URLSearchParams(location.search).get('theme') || localStorage.getItem('talawat-theme') || 'paper'; } catch (error) { /* التخزين غير متاح */ }
  applyTheme(wanted);

  themeButtons.forEach(function (button) {
    button.addEventListener('click', function () { applyTheme(button.getAttribute('data-theme-btn')); });
  });

  /* ---------- تشغيل سريع من الواجهة ---------- */
  /* ---------- بطاقات البلايستات في أعلى الصفحة ---------- */
  var plCards = Array.prototype.slice.call(document.querySelectorAll('[data-open-playlist]'));

  function playlistById(id) {
    var found = null;
    PLAYLISTS.forEach(function (item) { if (item.id === id) found = item; });
    return found;
  }

  plCards.forEach(function (card) {
    card.addEventListener('click', function () {
      setPlaylist(card.getAttribute('data-open-playlist'));
    });
  });

  /* ---------- روابط تفتح الروائع ---------- */
  var browseLinks = Array.prototype.slice.call(document.querySelectorAll('[data-open-rawae]'));
  browseLinks.forEach(function (link) {
    link.addEventListener('click', function (event) {
      event.preventDefault();
      /* لو الزائر جوه المصحف، الرجوع للتلاوات بيقفل العرض من غير إعادة تحميل،
         فالصوت بيكمل. */
      hideMushaf();
      if (isMushafRoute(location.hash)) {
        try { history.replaceState(null, '', location.pathname + location.search); } catch (e) { /* لا يهم */ }
      }
      setPlaylist('rawae');
    });
  });

  /* «ابدأ الاستماع» بيشغّل التسجيل المفضّل: الشعراء ٦٩–١٠٤ (٢٠٢٥). */
  var FAV_FILE = 'rec-a06.mp3';
  function playFavourite() {
    var fav = null;
    for (var i = 0; i < TRACKS.length; i++) {
      if (TRACKS[i].file && TRACKS[i].file.indexOf(FAV_FILE) !== -1) { fav = TRACKS[i]; break; }
    }
    if (!fav) return false;
    setPlaylist('rawae', { noScroll: true });
    openYear(yearOf(fav), { noScroll: true });
    var at = active.tracks.indexOf(fav);
    if (at < 0) at = 0;
    play(at);
    return true;
  }
  heroPlay.addEventListener('click', function () {
    if (playFavourite()) return;
    setPlaylist('rawae', { noScroll: true });
    openYear(newestYear(), { noScroll: true });
    play(0);
  });

  /* عدد كل بلايست على بطاقته، حتى قبل ما الزائر يختار. */
  PLAYLISTS.forEach(function (item) {
    var meta = document.querySelector('[data-open-playlist="' + item.id + '"] [data-card-meta]');
    if (meta && item.tracks && item.tracks.length) {
      meta.textContent = ar(item.tracks.length) + ' ' + (item.unit || 'تلاوة');
    }
  });

  /* رابط #/t/<اسم الملف> يفتح التلاوة نفسها جاهزة للتشغيل. */
  function openFromHash() {
    var match = /^#\/(t|v)\/(.+)$/.exec(location.hash || '');
    if (!match) return false;
    var isVideo = match[1] === 'v';
    var slug = decodeURIComponent(match[2]);
    for (var p = 0; p < PLAYLISTS.length; p++) {
      var list = PLAYLISTS[p].tracks || [];
      for (var i = 0; i < list.length; i++) {
        if (slugOf(list[i]) !== slug) continue;
        if (!!list[i].video !== isVideo) continue;
        setPlaylist(PLAYLISTS[p].id, { noScroll: true });
        if (!isVideo && PLAYLISTS[p].id === 'rawae') {
          openYear(yearOf(list[i]), { noScroll: true });
          var moved = active.tracks.indexOf(list[i]);
          if (moved >= 0) i = moved;
        }
        if (isVideo) openVideo(i); else play(i);
        var target = cards[i] && cards[i].el;
        if (target && target.scrollIntoView) {
          requestAnimationFrame(function () {
            target.scrollIntoView({ block: 'center', behavior: 'instant' });
          });
        }
        setTimeout(function () {
          if (current >= 0 && audio.paused) plStatus.textContent = 'اضغط تشغيل للاستماع.';
        }, 800);
        return true;
      }
    }
    return false;
  }

  window.addEventListener('hashchange', function () {
    if (/^#\/(t|v)\//.test(location.hash || '')) openFromHash();
  });

  /* ---------- المصحف جوه نفس الصفحة ----------
     الصفحة ما بتعملش إعادة تحميل لما الزائر يفتح المصحف، فالمشغّل بيفضل شغال
     والصوت ما يقفش. الروابط: #/mushaf للمصحف، #/s/<سورة> و#/j/<جزء> جواه. */
  var mfShell = document.getElementById('mushaf-shell');
  var mfMain = document.getElementById('top');
  var mfReady = false;
  var mfBusy = false;

  function isMushafRoute(h) {
    h = h || '';
    return h === '#/mushaf' || /^#\/(s|j)\/\d+$/.test(h);
  }

  function showMushaf() {
    if (!mfShell) return;
    if (mfMain) mfMain.hidden = true;
    mfShell.hidden = false;
    window.MUSHAF_ACTIVE = true;
  }

  function hideMushaf() {
    if (!mfShell || mfShell.hidden) return;
    mfShell.hidden = true;
    if (mfMain) mfMain.hidden = false;
    window.MUSHAF_ACTIVE = false;
    document.body.classList.remove('mf-reading');
  }

  /* المصحف بيفتح جوّه الصفحة مش تحميل صفحة، فمفيش عدّاد بيحسبه.
     بنبعت عدد واحد على مسار mushaf.html، مرة واحدة في كل تحميل،
     بـsendBeacon: مفيش تنقّل ومفيش إعادة تحميل والصوت ما بيقفش. */
  var countedMushaf = false;
  function countMushafView() {
    if (countedMushaf) return;
    countedMushaf = true;
    var send = function () {
      if (window.goatcounter && typeof window.goatcounter.count === 'function') {
        window.goatcounter.count({
          path: '/tilawat/mushaf.html',
          title: 'المصحف كاملًا — تلاوات الشيخ عبد الحميد زايد'
        });
      }
    };
    if (window.goatcounter) send(); else setTimeout(send, 2000);
  }

  function openMushaf() {
    if (!mfShell) return;
    countMushafView();
    if (mfReady) {
      showMushaf();
      if (window.MushafAPI) window.MushafAPI.route();
      return;
    }
    if (mfBusy) return;
    mfBusy = true;
    showMushaf();
    fetch(ROOT + 'mushaf.html').then(function (r) { return r.text(); }).then(function (html) {
      var doc = new DOMParser().parseFromString(html, 'text/html');
      var src = doc.querySelector('.mf-main');
      mfShell.innerHTML = src ? src.innerHTML : '';
      window.MUSHAF_EMBED = true;
      var tag = document.createElement('script');
      tag.src = ROOT + 'assets/js/mushaf.js?v=98';
      tag.onload = function () {
        mfReady = true;
        mfBusy = false;
        if (window.MushafAPI) window.MushafAPI.route();
      };
      tag.onerror = function () { mfBusy = false; location.href = ROOT + 'mushaf.html'; };
      document.body.appendChild(tag);
    }).catch(function () {
      mfBusy = false;
      location.href = ROOT + 'mushaf.html';
    });
  }

  /* رابط المصحف في القائمة بيفتح العرض بدل ما يحمّل صفحة تانية. */
  Array.prototype.slice.call(document.querySelectorAll('a[href="mushaf.html"], a[href$="/mushaf.html"]')).forEach(function (a) {
    a.addEventListener('click', function (ev) {
      if (ev.metaKey || ev.ctrlKey || ev.shiftKey || ev.altKey || ev.button) return;
      ev.preventDefault();
      if (isMushafRoute(location.hash)) openMushaf();
      else location.hash = '#/mushaf';
    });
  });

  window.addEventListener('hashchange', function () {
    if (isMushafRoute(location.hash)) openMushaf();
    else hideMushaf();
  });

  if (isMushafRoute(location.hash)) openMushaf();

  /* تسجيل عامل الخدمة: بيخزّن الصفحات والنص القرآني علشان الموقع يفتح من غير نت. */
  var swSecure = location.protocol === 'https:' || location.hostname === 'localhost' || location.hostname === '127.0.0.1';
  if ('serviceWorker' in navigator && swSecure) {
    window.addEventListener('load', function () {
      navigator.serviceWorker.register(ROOT + 'sw.js', { scope: ROOT || './' }).catch(function () { /* لا يهم */ });
    });
  }

  /* الصفحة تبدأ فاضية: مفيش تلاوات غير لما الزائر يختار بلايست. */
  paint();
  openFromHash();
  openStandalone();
})();
