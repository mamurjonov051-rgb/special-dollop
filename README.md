# Baraka Market — Oziq-ovqat va kiyim-kechak do'koni

Zamonaviy dizaynda tayyorlangan, **3 ta rol** (`Xaridor`, `Sotuvchi`, `Admin`) bilan ishlaydigan to'liq interaktiv veb-sayt.

## Qanday ishga tushiriladi?

Hech qanday dastur o'rnatish (`npm install`) shart emas!
Shunchaki papkadagi **[index.html](./index.html)** faylini brauzerda (Chrome, Edge, Firefox) ikki marta bosib oching.

Saytga kirishdan oldin **email va parol** talab qilinadi. Kiritilgan ma'lumotlarga qarab tizim sizni avtomatik ravishda tegishli kabinetga (`Xaridor`, `Sotuvchi` yoki `Admin`) yo'naltiradi.

## Kirish ma'lumotlari

| Rol | Email | Parol | Asosiy imkoniyatlar |
| --- | --- | --- | --- |
| **Admin** | `admin@baraka.uz` | `BarakaAdmin2026!` | Xaridorlarni bloklash/blokdan chiqarish, xabarlarni o'qish va javob berish, buyurtmalarni boshqarish va yangi buyurtma yaratish, muddati o'tgan mahsulotlar nazorati, do'kon manzilini tahrirlash va **parolni o'zgartirish** |
| **Sotuvchi** | `sotuvchi@baraka.uz` | `123` | Profilni o'zgartirish, profil rasmini joylash, mahsulot qo'shish/tahrirlash/o'chirish (rasm yuklash bilan), muddat va yo'riqnoma kiritish, buyurtmalarni boshqarish va **parolni o'zgartirish** |
| **Xaridor** | `ali@mail.uz` | `123` | Kategoriyalar (Sabzavotlar, Mevalar, Ichimliklar, Kiyim-kechaklar), narx va muddat tekshiruvi, yo'riqnoma, xarita, savat/buyurtma, adminga xabar yuborish |

> Yangi xaridorlar kirish oynasidagi **«Ro'yxatdan o'tish»** bo'limidan o'z email va parolini yaratib kirishlari mumkin.

## Eslatma

Barcha o'zgarishlar (yangi parollar, mahsulotlar, yuklangan rasmlar, buyurtmalar, xabarlar, bloklangan xaridorlar) brauzer xotirasida (`localStorage`) saqlanadi. Dastlabki holatga qaytarish uchun sayt pastki qismidagi **«Demo ma'lumotlarni tiklash»** tugmasini bosing.
