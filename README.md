# AutoVault API

REST API لمعرض سيارات مبني باستخدام Express وMongoDB وفق نمط MVC. يدعم المصادقة بـJWT، صلاحيات المستخدم والمدير، إدارة السيارات، حجوزات تجارب القيادة، وإحصائيات الإدارة.

## المتطلبات

- Node.js 18 أو أحدث
- MongoDB محلي أو MongoDB Atlas

## التشغيل

```bash
npm install
copy .env.example .env
npm run seed
npm run dev
```

عدّل `MONGODB_URI` و`JWT_SECRET` وبيانات المدير داخل `.env` قبل تنفيذ seed. يعمل الخادم افتراضيًا على `http://localhost:5000`.

> لا ترفع ملف `.env` إلى GitHub. غيّر كلمة مرور المدير الافتراضية قبل الاستخدام الحقيقي.

## المصادقة والصلاحيات

يرجع التسجيل وتسجيل الدخول `token`. أرسله إلى المسارات المحمية بهذا الترويس:

```text
Authorization: Bearer YOUR_JWT_TOKEN
```

لا يمكن اختيار دور `admin` أثناء التسجيل العام. ينشئ `npm run seed` حساب المدير وفق متغيرات `ADMIN_*`.

## المسارات

### Auth — `/api/auth`

| Method | Path | Access | Description |
|---|---|---|---|
| POST | `/signup` | Public | إنشاء مستخدم |
| POST | `/login` | Public | تسجيل الدخول |
| POST | `/logout` | User | تسجيل الخروج من جهة العميل |
| GET | `/profile` | User | الملف الشخصي |
| PUT | `/profile` | User | تحديث الاسم والهاتف والصورة |

### Cars — `/api/cars`

| Method | Path | Access | Description |
|---|---|---|---|
| GET | `/` | Public | القائمة والفلاتر والبحث والترتيب والصفحات |
| GET | `/featured` | Public | السيارات المميزة المتاحة |
| GET | `/:id` | Public | تفاصيل سيارة |
| POST | `/` | Admin | إضافة سيارة |
| PUT | `/:id` | Admin | تحديث سيارة |
| DELETE | `/:id` | Admin | حذف سيارة بلا حجوزات نشطة |
| PATCH | `/:id/availability` | Admin | تحديث التوفر |

خيارات القائمة: `brand`, `condition`, `transmission`, `fuelType`, `minPrice`, `maxPrice`, `search`, `page`, `limit`، و`sort` بقيم `newest`, `price_asc`, `price_desc`, `year_desc`.

### Test drives — `/api/test-drives`

| Method | Path | Access | Description |
|---|---|---|---|
| POST | `/` | User | حجز موعد مستقبلي لسيارة متاحة |
| GET | `/my` | User | حجوزاتي |
| GET | `/` | Admin | جميع الحجوزات؛ يقبل `status` |
| PATCH | `/:id/status` | Admin | Approved أو Completed أو Cancelled |

القيم المتاحة للحالة: `Pending`, `Approved`, `Completed`, `Cancelled`.

### Admin — `/api/admin`

| Method | Path | Access | Description |
|---|---|---|---|
| GET | `/stats` | Admin | المتاح والمباع والعملاء والطلبات المعلقة |
| GET | `/users` | Admin | العملاء مع Pagination |

## أمثلة Body

```json
{
  "name": "Ali Hassan",
  "email": "ali@example.com",
  "password": "StrongPass123"
}
```

```json
{
  "carId": "MONGODB_CAR_ID",
  "requestedDate": "2027-01-15T10:00:00.000Z",
  "notes": "Morning appointment"
}
```

طلبات Postman موجودة داخل `postman/AutoVault API` بصيغة Collection v3. افتح مجلد المشروع في Postman Local mode لتظهر الطلبات. تحفظ اختبارات Login التوكن تلقائيًا في متغيري `userToken` و`adminToken`، كما تحفظ طلبات الإنشاء معرفي `carId` و`testDriveId` تلقائيًا.

## ملاحظات

- `logout` في JWT عديم الحالة يطلب من العميل حذف التوكن؛ لا توجد قائمة حظر tokens.
- الروابط في `images` و`avatar` تُحفظ كنصوص ولا يرفع المشروع ملفات صور.
- الاختبارات المحلية لا تثبت الاتصال بخدمة MongoDB Atlas ما لم تضبط URI صالحًا.
