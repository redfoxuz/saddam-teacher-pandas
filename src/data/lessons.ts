export interface Lesson {
  id: number;
  title: string;
  titleUz: string;
  description: string;
  icon: string;
  content: string;
  code: string;
}

export const lessons: Lesson[] = [
  {
    id: 1,
    title: "What is Pandas?",
    titleUz: "Pandas nima?",
    description: "Pandas kutubxonasi haqida asosiy tushunchalar",
    icon: "🐼",
    content: `Pandas - bu Python dasturlash tilida ma'lumotlarni tahlil qilish uchun eng mashhur kutubxona. 

**Pandas nima uchun kerak?**
- Ma'lumotlarni o'qish va yozish (CSV, Excel, JSON)
- Ma'lumotlarni tozalash va tayyorlash
- Ma'lumotlarni filtrlash va saralash
- Statistik tahlil qilish
- Ma'lumotlarni guruhlash

**Asosiy tushunchalar:**
- **Series** - bir o'lchovli massiv (ustun)
- **DataFrame** - ikki o'lchovli jadval (Excel jadvaliga o'xshash)

Pandas nomi "Panel Data" so'zlaridan olingan. U 2008-yilda Wes McKinney tomonidan yaratilgan.`,
    code: `# Pandas kutubxonasini import qilish
import pandas as pd

# Pandas versiyasini tekshirish
print(pd.__version__)
# Output: 2.0.0 (yoki sizning versiyangiz)

# Oddiy Series yaratish
numbers = pd.Series([1, 2, 3, 4, 5])
print(numbers)
# 0    1
# 1    2
# 2    3
# 3    4
# 4    5
# dtype: int64

# Oddiy DataFrame yaratish
data = {
    'ism': ['Ali', 'Vali', 'Salim'],
    'yosh': [25, 30, 22]
}
df = pd.DataFrame(data)
print(df)
#     ism  yosh
# 0   Ali    25
# 1  Vali    30
# 2 Salim    22`
  },
  {
    id: 2,
    title: "Installing & Setup",
    titleUz: "O'rnatish va Sozlash",
    description: "Pandas kutubxonasini o'rnatish",
    icon: "⚙️",
    content: `**Pandas o'rnatish usullari:**

1. **pip orqali o'rnatish** (eng oddiy usul):
   Terminal yoki CMD da quyidagi buyruqni yozing.

2. **Anaconda orqali o'rnatish**:
   Agar Anaconda ishlatayotgan bo'lsangiz, conda ishlatishingiz mumkin.

3. **Jupyter Notebook da**:
   Jupyter ichida ham o'rnatishingiz mumkin.

**Tavsiya:**
- Python 3.8 yoki undan yuqori versiyasini ishlating
- Virtual environment yarating (ixtiyoriy, lekin tavsiya etiladi)

**Tekshirish:**
O'rnatilganini tekshirish uchun Python da import qilib ko'ring.`,
    code: `# pip orqali o'rnatish (Terminal/CMD da)
# pip install pandas

# Anaconda orqali o'rnatish
# conda install pandas

# Jupyter Notebook ichida o'rnatish
# !pip install pandas

# Virtual environment yaratish (tavsiya etiladi)
# python -m venv pandas_env
# source pandas_env/bin/activate  (Linux/Mac)
# pandas_env\\Scripts\\activate     (Windows)

# O'rnatilganini tekshirish
import pandas as pd

print("Pandas muvaffaqiyatli o'rnatildi!")
print(f"Versiya: {pd.__version__}")

# Pandas haqida ma'lumot
print(pd.show_versions())`
  },
  {
    id: 3,
    title: "Series",
    titleUz: "Series - Bir o'lchovli massiv",
    description: "Pandas Series bilan ishlash",
    icon: "📊",
    content: `**Series nima?**
Series - bu Pandas'ning asosiy ma'lumot tuzilmasi. U bir o'lchovli massiv bo'lib, har bir elementga indeks biriktirilgan.

**Series xususiyatlari:**
- Bir xil turdagi ma'lumotlar saqlaydi
- Har bir element o'z indeksiga ega
- NumPy array ga o'xshash, lekin ko'proq imkoniyatlarga ega

**Series yaratish usullari:**
1. Listdan yaratish
2. Dictionary dan yaratish
3. Skalyar qiymatdan yaratish

**Muhim atributlar:**
- .values - qiymatlar
- .index - indekslar
- .dtype - ma'lumot turi
- .shape - o'lcham`,
    code: `import pandas as pd

# 1. Listdan Series yaratish
fruits = pd.Series(['olma', 'banan', 'uzum', 'anor'])
print("Mevalar:")
print(fruits)
# 0     olma
# 1    banan
# 2     uzum
# 3     anor
# dtype: object

# 2. Dictionary dan Series yaratish
narxlar = pd.Series({
    'olma': 15000,
    'banan': 20000,
    'uzum': 25000,
    'anor': 18000
})
print("Narxlar (so'm):")
print(narxlar)

# 3. Custom indeks bilan
baholar = pd.Series(
    [85, 92, 78, 95],
    index=['Matematika', 'Fizika', 'Kimyo', 'Biologiya']
)
print("Baholar:")
print(baholar)

# Series atributlari
print(f"Qiymatlar: {baholar.values}")
print(f"Indekslar: {baholar.index.tolist()}")
print(f"Turi: {baholar.dtype}")
print(f"O'lcham: {baholar.shape}")

# Elementlarga murojaat
print(f"Matematika bahosi: {baholar['Matematika']}")
print(f"Birinchi baho: {baholar.iloc[0]}")`
  },
  {
    id: 4,
    title: "DataFrame",
    titleUz: "DataFrame - Jadval strukturasi",
    description: "Pandas DataFrame asoslari",
    icon: "📋",
    content: `**DataFrame nima?**
DataFrame - bu ikki o'lchovli jadval strukturasi. Excel yoki SQL jadvaliga o'xshash. Har bir ustun - Series.

**DataFrame xususiyatlari:**
- Qator va ustunlardan iborat
- Har bir ustun turli xil ma'lumot turiga ega bo'lishi mumkin
- Qator va ustun indekslari mavjud

**DataFrame yaratish usullari:**
1. Dictionary dan
2. Listlar listidan
3. Series lardan
4. Fayldan o'qish (CSV, Excel)

**Muhim atributlar:**
- .shape - o'lcham (qatorlar, ustunlar)
- .columns - ustun nomlari
- .index - qator indekslari
- .dtypes - ustunlar turi
- .info() - umumiy ma'lumot`,
    code: `import pandas as pd

# 1. Dictionary dan DataFrame yaratish
talabalar = pd.DataFrame({
    'ism': ['Ali', 'Vali', 'Salim', 'Malika', 'Zarina'],
    'yosh': [20, 22, 19, 21, 20],
    'fakultet': ['IT', 'Matematika', 'IT', 'Fizika', 'IT'],
    'baho': [85, 92, 78, 95, 88]
})
print("Talabalar jadvali:")
print(talabalar)

# 2. Listlar listidan yaratish
data = [
    ['Toshkent', 3000000, 'Poytaxt'],
    ['Samarqand', 550000, 'Viloyat'],
    ['Buxoro', 280000, 'Viloyat']
]
shaharlar = pd.DataFrame(
    data,
    columns=['Shahar', 'Aholi', 'Turi']
)
print("Shaharlar:")
print(shaharlar)

# DataFrame atributlari
print(f"O'lcham: {talabalar.shape}")
print(f"Ustunlar: {talabalar.columns.tolist()}")
print("Ma'lumot turlari:")
print(talabalar.dtypes)

# Birinchi/oxirgi qatorlar
print("Birinchi 3 ta qator:")
print(talabalar.head(3))

print("Oxirgi 2 ta qator:")
print(talabalar.tail(2))

# Umumiy ma'lumot
print("Umumiy ma'lumot:")
print(talabalar.info())`
  },
  {
    id: 5,
    title: "Reading CSV",
    titleUz: "CSV fayllarni o'qish",
    description: "CSV fayllar bilan ishlash",
    icon: "📄",
    content: `**CSV nima?**
CSV (Comma Separated Values) - vergul bilan ajratilgan qiymatlar formati. Ma'lumotlarni saqlashning eng oddiy usullaridan biri.

**CSV o'qish:**
pd.read_csv() funktsiyasi yordamida CSV faylni o'qishingiz mumkin.

**Muhim parametrlar:**
- filepath - fayl yo'li
- sep - ajratuvchi belgi (default: ,)
- header - sarlavha qatori
- names - ustun nomlari
- index_col - indeks ustuni
- encoding - kodlash (utf-8, cp1251)
- nrows - o'qiladigan qatorlar soni

**CSV yozish:**
df.to_csv() metodi yordamida DataFrame ni CSV faylga yozishingiz mumkin.`,
    code: `import pandas as pd

# CSV faylni o'qish
# df = pd.read_csv('data.csv')

# Namuna uchun DataFrame yaratamiz
data = {
    'mahsulot': ['Laptop', 'Telefon', 'Planshet', 'Monitor'],
    'narx': [8000000, 4000000, 3000000, 2500000],
    'soni': [10, 25, 15, 20],
    'kategoriya': ['Kompyuter', 'Mobil', 'Mobil', 'Kompyuter']
}
df = pd.DataFrame(data)

# CSV ga saqlash
df.to_csv('mahsulotlar.csv', index=False)
print("CSV faylga saqlandi!")

# CSV dan o'qish
df_read = pd.read_csv('mahsulotlar.csv')
print("O'qilgan ma'lumot:")
print(df_read)

# Turli parametrlar bilan o'qish

# Vergul o'rniga nuqta-vergul ajratuvchi
# df = pd.read_csv('file.csv', sep=';')

# Faqat birinchi 100 qatorni o'qish
# df = pd.read_csv('file.csv', nrows=100)

# Maxsus ustun nomlari bilan
# df = pd.read_csv('file.csv', names=['A', 'B', 'C'])

# Indeks ustunini belgilash
# df = pd.read_csv('file.csv', index_col='id')

# Encoding belgilash (Kirill harflari uchun)
# df = pd.read_csv('file.csv', encoding='utf-8')`
  },
  {
    id: 6,
    title: "Reading Excel",
    titleUz: "Excel fayllarni o'qish",
    description: "Excel fayllar bilan ishlash",
    icon: "📗",
    content: `**Excel fayllarni o'qish:**
Pandas Excel fayllarni ham osongina o'qiy oladi. Buning uchun openpyxl kutubxonasi kerak bo'ladi.

**O'rnatish:**
pip install openpyxl

**Muhim parametrlar:**
- sheet_name - varaq nomi yoki raqami
- header - sarlavha qatori
- usecols - faqat kerakli ustunlar
- skiprows - o'tkazib yuboriladigan qatorlar
- nrows - o'qiladigan qatorlar soni

**Ko'p varaqli Excel:**
Bir nechta varaqni bir vaqtda o'qish mumkin.

**Excel ga yozish:**
df.to_excel() metodi yordamida DataFrame ni Excel faylga yozishingiz mumkin.`,
    code: `import pandas as pd

# Excel faylni o'qish
# df = pd.read_excel('data.xlsx')

# Namuna DataFrame
sotuvlar = pd.DataFrame({
    'oy': ['Yanvar', 'Fevral', 'Mart', 'Aprel'],
    'sotuv': [15000000, 18000000, 22000000, 19000000],
    'xarajat': [8000000, 9000000, 10000000, 9500000],
    'foyda': [7000000, 9000000, 12000000, 9500000]
})

# Excel ga saqlash
sotuvlar.to_excel('sotuvlar.xlsx', index=False)
print("Excel faylga saqlandi!")

# Excel dan o'qish
df = pd.read_excel('sotuvlar.xlsx')
print("O'qilgan ma'lumot:")
print(df)

# Maxsus varaqni o'qish
# df = pd.read_excel('file.xlsx', sheet_name='Sheet2')

# Varaq raqami bo'yicha (0 dan boshlanadi)
# df = pd.read_excel('file.xlsx', sheet_name=0)

# Faqat kerakli ustunlarni o'qish
# df = pd.read_excel('file.xlsx', usecols=['A', 'C', 'E'])

# Birinchi 2 qatorni o'tkazib yuborish
# df = pd.read_excel('file.xlsx', skiprows=2)

# Bir nechta varaqni o'qish (dictionary qaytaradi)
# dfs = pd.read_excel('file.xlsx', sheet_name=['Sheet1', 'Sheet2'])

# Ko'p varaqli Excel yaratish
with pd.ExcelWriter('hisobot.xlsx') as writer:
    sotuvlar.to_excel(writer, sheet_name='Sotuvlar', index=False)
    sotuvlar.to_excel(writer, sheet_name='Nusxa', index=False)
print("Ko'p varaqli Excel yaratildi!")`
  },
  {
    id: 7,
    title: "Working with API data",
    titleUz: "API ma'lumotlari bilan ishlash",
    description: "JSON va API dan ma'lumot olish",
    icon: "🌐",
    content: `**API nima?**
API (Application Programming Interface) - turli xizmatlardan ma'lumot olish imkonini beradi.

**JSON format:**
Ko'pchilik API lar JSON formatida ma'lumot qaytaradi. Pandas JSON bilan yaxshi ishlaydi.

**Usullar:**
1. pd.read_json() - JSON faylni o'qish
2. pd.json_normalize() - ichki JSON ni tekislash
3. requests + pd.DataFrame() - API dan olish

**Muhim:**
API dan ma'lumot olish uchun requests kutubxonasi kerak:
pip install requests`,
    code: `import pandas as pd
# import requests  # API uchun kerak

# 1. JSON faylni o'qish
# df = pd.read_json('data.json')

# JSON string dan DataFrame yaratish
json_data = '''
[
    {"ism": "Ali", "yosh": 25, "shahar": "Toshkent"},
    {"ism": "Vali", "yosh": 30, "shahar": "Samarqand"},
    {"ism": "Salim", "yosh": 22, "shahar": "Buxoro"}
]
'''
df = pd.read_json(json_data)
print("JSON dan yaratilgan DataFrame:")
print(df)

# 2. Dictionary dan DataFrame (API response o'xshash)
api_response = {
    'users': [
        {'id': 1, 'name': 'Ali', 'email': 'ali@mail.uz'},
        {'id': 2, 'name': 'Vali', 'email': 'vali@mail.uz'},
        {'id': 3, 'name': 'Salim', 'email': 'salim@mail.uz'}
    ]
}
df_users = pd.DataFrame(api_response['users'])
print("API response dan DataFrame:")
print(df_users)

# 3. Ichki (nested) JSON ni tekislash
nested_data = [
    {'ism': 'Ali', 'manzil': {'shahar': 'Toshkent', 'tuman': 'Chilonzor'}},
    {'ism': 'Vali', 'manzil': {'shahar': 'Samarqand', 'tuman': 'Registon'}}
]
df_flat = pd.json_normalize(nested_data)
print("Tekislangan JSON:")
print(df_flat)

# 4. Haqiqiy API dan ma'lumot olish (namuna)
# response = requests.get('https://api.example.com/data')
# data = response.json()
# df = pd.DataFrame(data)

# JSON ga saqlash
df.to_json('users.json', orient='records', indent=2)
print("JSON faylga saqlandi!")`
  },
  {
    id: 8,
    title: "Index & Columns",
    titleUz: "Indeks va Ustunlar",
    description: "Indeks va ustunlar bilan ishlash",
    icon: "🔢",
    content: `**Indeks nima?**
Indeks - bu qatorlarni identifikatsiya qiluvchi yorliq. Default holatda 0 dan boshlanuvchi raqamlar.

**Ustunlar:**
Ustunlar - DataFrame ning asosiy qismi. Har bir ustun Series ob'ekti.

**Indeks operatsiyalari:**
- set_index() - yangi indeks o'rnatish
- reset_index() - indeksni qayta tiklash
- reindex() - indeksni qayta tartiblash

**Ustun operatsiyalari:**
- Qayta nomlash
- Qo'shish
- O'chirish
- Tartibni o'zgartirish`,
    code: `import pandas as pd

# DataFrame yaratish
df = pd.DataFrame({
    'id': [101, 102, 103, 104],
    'ism': ['Ali', 'Vali', 'Salim', 'Malika'],
    'yosh': [25, 30, 22, 28],
    'shahar': ['Toshkent', 'Samarqand', 'Buxoro', 'Toshkent']
})
print("Asl DataFrame:")
print(df)

# 1. Indeks operatsiyalari
# id ni indeks qilish
df_indexed = df.set_index('id')
print("id ustuni indeks sifatida:")
print(df_indexed)

# Indeksni qayta tiklash
df_reset = df_indexed.reset_index()
print("Indeks qayta tiklangan:")
print(df_reset)

# 2. Ustunlar bilan ishlash
print(f"Ustun nomlari: {df.columns.tolist()}")

# Ustunlarni qayta nomlash
df_renamed = df.rename(columns={
    'ism': 'Ism',
    'yosh': 'Yoshi',
    'shahar': 'Shahri'
})
print("Qayta nomlangan ustunlar:")
print(df_renamed)

# Yangi ustun qo'shish
df['maosh'] = [5000000, 7000000, 4500000, 6000000]
print("Yangi ustun qo'shilgan:")
print(df)

# Hisoblangan ustun qo'shish
df['soliq'] = df['maosh'] * 0.12
print("Soliq ustuni qo'shilgan:")
print(df)

# Ustunni o'chirish
df_dropped = df.drop(columns=['soliq'])
print("Soliq ustuni o'chirilgan:")
print(df_dropped)

# Ustunlar tartibini o'zgartirish
df_reordered = df[['id', 'ism', 'shahar', 'yosh', 'maosh', 'soliq']]
print("Tartib o'zgartirilgan:")
print(df_reordered)`
  },
  {
    id: 9,
    title: "Filtering & Selection",
    titleUz: "Filtrlash va Tanlash",
    description: "Ma'lumotlarni filtrlash va tanlash",
    icon: "🔍",
    content: `**Ma'lumotlarni tanlash usullari:**

1. **Ustun tanlash:**
   - df['ustun'] - bitta ustun (Series)
   - df[['ustun1', 'ustun2']] - bir nechta ustun

2. **Qator tanlash:**
   - df.loc[] - yorliq bo'yicha
   - df.iloc[] - pozitsiya bo'yicha

3. **Filtrlash:**
   - Boolean indexing
   - query() metodi

**Taqqoslash operatorlari:**
- == (teng)
- != (teng emas)
- > (katta)
- < (kichik)
- >= (katta yoki teng)
- <= (kichik yoki teng)

**Mantiqiy operatorlar:**
- & (va)
- | (yoki)
- ~ (emas)`,
    code: `import pandas as pd

# Ma'lumot yaratish
df = pd.DataFrame({
    'ism': ['Ali', 'Vali', 'Salim', 'Malika', 'Zarina', 'Bobur'],
    'yosh': [25, 30, 22, 28, 24, 35],
    'shahar': ['Toshkent', 'Samarqand', 'Toshkent', 'Buxoro', 'Toshkent', 'Samarqand'],
    'maosh': [5000000, 7000000, 4500000, 6000000, 5500000, 8000000]
})
print("Ma'lumotlar:")
print(df)

# 1. Ustun tanlash
print("Faqat ismlar:")
print(df['ism'])

print("Ism va maosh:")
print(df[['ism', 'maosh']])

# 2. loc - yorliq bo'yicha
print("2-qator (loc):")
print(df.loc[2])

print("1 dan 3 gacha qatorlar:")
print(df.loc[1:3])

# 3. iloc - pozitsiya bo'yicha
print("Birinchi 3 qator va birinchi 2 ustun:")
print(df.iloc[:3, :2])

# 4. Filtrlash (Boolean indexing)
print("Yoshi 25 dan katta bo'lganlar:")
print(df[df['yosh'] > 25])

print("Toshkentliklar:")
print(df[df['shahar'] == 'Toshkent'])

# 5. Bir nechta shart (& - va, | - yoki)
print("Toshkentlik va yoshi 25 dan katta:")
print(df[(df['shahar'] == 'Toshkent') & (df['yosh'] > 25)])

print("Maoshi 6M dan katta YOKI Samarqandlik:")
print(df[(df['maosh'] > 6000000) | (df['shahar'] == 'Samarqand')])

# 6. isin() - ro'yxatda bor-yo'qligini tekshirish
print("Toshkent yoki Buxoroliklar:")
print(df[df['shahar'].isin(['Toshkent', 'Buxoro'])])

# 7. query() metodi
print("query() bilan filtrlash:")
print(df.query('yosh > 25 and maosh > 5000000'))`
  },
  {
    id: 10,
    title: "Sorting",
    titleUz: "Saralash",
    description: "Ma'lumotlarni saralash",
    icon: "📶",
    content: `**Saralash usullari:**

1. **sort_values()** - qiymat bo'yicha saralash
   - by - saralash ustuni
   - ascending - o'sish/kamayish tartibi
   - inplace - joyida o'zgartirish

2. **sort_index()** - indeks bo'yicha saralash

**Bir nechta ustun bo'yicha saralash:**
by parametriga listda ustun nomlari beriladi.

**Maxsus saralash:**
key parametri yordamida maxsus saralash funksiyasi berilishi mumkin.`,
    code: `import pandas as pd

# Ma'lumot yaratish
df = pd.DataFrame({
    'ism': ['Ali', 'Vali', 'Salim', 'Malika', 'Zarina'],
    'yosh': [25, 30, 22, 28, 24],
    'maosh': [5000000, 7000000, 4500000, 6000000, 5500000],
    'tajriba': [3, 7, 1, 5, 2]
})
print("Asl ma'lumot:")
print(df)

# 1. Bitta ustun bo'yicha saralash (o'sish)
print("Yoshi bo'yicha o'sish tartibida:")
print(df.sort_values(by='yosh'))

# 2. Kamayish tartibida saralash
print("Maoshi bo'yicha kamayish tartibida:")
print(df.sort_values(by='maosh', ascending=False))

# 3. Bir nechta ustun bo'yicha saralash
print("Tajriba (kamayish), keyin yosh (o'sish):")
print(df.sort_values(
    by=['tajriba', 'yosh'],
    ascending=[False, True]
))

# 4. Indeks bo'yicha saralash
df_shuffled = df.sample(frac=1)  # Tasodifiy aralashtirish
print("Aralashtirilgan:")
print(df_shuffled)

print("Indeks bo'yicha saralangan:")
print(df_shuffled.sort_index())

# 5. Maxsus saralash (ism uzunligi bo'yicha)
print("Ism uzunligi bo'yicha:")
print(df.sort_values(by='ism', key=lambda x: x.str.len()))

# 6. NaN qiymatlarni saralash
df_nan = df.copy()
df_nan.loc[1, 'maosh'] = None
print("NaN li ma'lumot:")
print(df_nan)

print("NaN oxirida:")
print(df_nan.sort_values(by='maosh', na_position='last'))

print("NaN boshida:")
print(df_nan.sort_values(by='maosh', na_position='first'))

# 7. Eng katta/kichik qiymatlar
print("Eng katta 3 ta maosh:")
print(df.nlargest(3, 'maosh'))

print("Eng kichik 2 ta yosh:")
print(df.nsmallest(2, 'yosh'))`
  },
  {
    id: 11,
    title: "Handling Missing Data",
    titleUz: "Yo'qolgan ma'lumotlar",
    description: "NaN va null qiymatlar bilan ishlash",
    icon: "❓",
    content: `**Yo'qolgan ma'lumotlar (Missing Data):**
Haqiqiy ma'lumotlarda ko'pincha ba'zi qiymatlar yo'q bo'ladi. Pandas bu qiymatlarni NaN (Not a Number) sifatida ko'rsatadi.

**Tekshirish metodlari:**
- isna() / isnull() - NaN qiymatlarni topish
- notna() / notnull() - NaN bo'lmagan qiymatlar

**Tozalash usullari:**
1. **dropna()** - NaN li qatorlarni o'chirish
2. **fillna()** - NaN ni boshqa qiymat bilan almashtirish

**fillna() strategiyalari:**
- O'rtacha qiymat
- Oldingi/keyingi qiymat
- Maxsus qiymat`,
    code: `import pandas as pd

# NaN li ma'lumot yaratish
df = pd.DataFrame({
    'ism': ['Ali', 'Vali', None, 'Malika', 'Zarina'],
    'yosh': [25, None, 22, 28, None],
    'maosh': [5000000, 7000000, None, 6000000, 5500000],
    'shahar': ['Toshkent', 'Samarqand', 'Buxoro', None, 'Toshkent']
})
print("Asl ma'lumot (NaN li):")
print(df)

# 1. NaN qiymatlarni tekshirish
print("NaN qiymatlar (True = NaN):")
print(df.isna())

print("Har ustundagi NaN soni:")
print(df.isna().sum())

print(f"Umumiy NaN soni: {df.isna().sum().sum()}")

# 2. NaN li qatorlarni o'chirish
print("Har qanday NaN bo'lsa o'chirish:")
print(df.dropna())

print("Barcha ustunlar NaN bo'lsagina o'chirish:")
print(df.dropna(how='all'))

print("Kamida 3 ta haqiqiy qiymat bo'lishi kerak:")
print(df.dropna(thresh=3))

# 3. NaN ni almashtirish
print("NaN ni 0 bilan almashtirish:")
print(df.fillna(0))

# 4. Ustun bo'yicha turli qiymatlar
print("Ustun bo'yicha almashtirish:")
df_filled = df.fillna({
    'ism': 'Nomalum',
    'yosh': df['yosh'].mean(),
    'maosh': df['maosh'].median(),
    'shahar': 'Belgilanmagan'
})
print(df_filled)

# 5. Oldingi qiymat bilan to'ldirish
print("Oldingi qiymat bilan (forward fill):")
print(df.ffill())

# 6. Keyingi qiymat bilan to'ldirish
print("Keyingi qiymat bilan (backward fill):")
print(df.bfill())

# 7. Interpolatsiya
df_numeric = pd.DataFrame({
    'qiymat': [1, None, None, 4, 5, None, 7]
})
print("Interpolatsiya:")
print(df_numeric.interpolate())`
  },
  {
    id: 12,
    title: "Cleaning Data",
    titleUz: "Ma'lumotlarni tozalash",
    description: "Ma'lumotlarni tozalash va tayyorlash",
    icon: "🧹",
    content: `**Ma'lumotlarni tozalash bosqichlari:**

1. **Dublikatlarni topish va o'chirish**
2. **Ma'lumot turini o'zgartirish**
3. **Stringlarni tozalash**
4. **Qiymatlarni almashtirish**
5. **Ustunlarni qayta nomlash**

**String metodlari:**
- str.strip() - bo'shliqlarni olib tashlash
- str.lower()/upper() - katta/kichik harfga
- str.replace() - almashtirish
- str.contains() - qidiruv

**Muhim funksiyalar:**
- duplicated() - dublikatlarni topish
- drop_duplicates() - dublikatlarni o'chirish
- astype() - turni o'zgartirish
- replace() - qiymatlarni almashtirish`,
    code: `import pandas as pd

# Iflos ma'lumot yaratish
df = pd.DataFrame({
    'ism': ['  Ali  ', 'VALI', 'salim', 'Ali', 'Malika  '],
    'email': ['ali@mail.uz', 'VALI@MAIL.UZ', 'salim@mail', 'ali@mail.uz', 'malika@mail.uz'],
    'yosh': ['25', '30', '22', '25', '28'],
    'status': ['active', 'Active', 'ACTIVE', 'inactive', 'active']
})
print("Iflos ma'lumot:")
print(df)

# 1. Dublikatlarni topish
print("Dublikatlar (True = dublikat):")
print(df.duplicated())

print("Dublikat qatorlar:")
print(df[df.duplicated(keep=False)])

# 2. Dublikatlarni o'chirish
df_unique = df.drop_duplicates()
print("Dublikatlarsiz:")
print(df_unique)

# 3. String tozalash
df['ism'] = df['ism'].str.strip()  # Bo'shliqlarni olib tashlash
df['ism'] = df['ism'].str.title()  # Birinchi harfni katta
df['email'] = df['email'].str.lower()  # Kichik harfga
df['status'] = df['status'].str.lower()
print("Stringlar tozalangan:")
print(df)

# 4. Ma'lumot turini o'zgartirish
df['yosh'] = df['yosh'].astype(int)
print("Yosh turi o'zgartirildi:")
print(df.dtypes)

# 5. Qiymatlarni almashtirish
df['status'] = df['status'].replace({
    'active': 'Faol',
    'inactive': 'Nofaol'
})
print("Status almashtirildi:")
print(df)

# 6. Email validatsiya (@ belgisi bor-yo'qligini tekshirish)
df['email_valid'] = df['email'].str.contains('@')
print("Email validatsiya:")
print(df)

# 7. Ortiqcha ustunlarni olib tashlash
df_clean = df.drop(columns=['email_valid'])

# 8. Ustunlarni qayta nomlash
df_clean = df_clean.rename(columns={
    'ism': 'Ism',
    'email': 'Email',
    'yosh': 'Yoshi',
    'status': 'Holati'
})
print("Toza ma'lumot:")
print(df_clean)`
  },
  {
    id: 13,
    title: "GroupBy",
    titleUz: "GroupBy - Guruhlash",
    description: "Ma'lumotlarni guruhlash",
    icon: "👥",
    content: `**GroupBy nima?**
GroupBy - ma'lumotlarni guruhlash va har bir guruh uchun agregatsiya qilish imkonini beradi.

**GroupBy jarayoni:**
1. **Split** - ma'lumotni guruhlarga bo'lish
2. **Apply** - har bir guruhga funksiya qo'llash
3. **Combine** - natijalarni birlashtirish

**Agregatsiya funksiyalari:**
- sum() - yig'indi
- mean() - o'rtacha
- count() - soni
- min() / max() - min/maks
- std() - standart og'ish

**Ko'p ustunli guruhlash:**
Bir nechta ustun bo'yicha guruhlash mumkin.`,
    code: `import pandas as pd

# Ma'lumot yaratish
df = pd.DataFrame({
    'shahar': ['Toshkent', 'Samarqand', 'Toshkent', 'Buxoro', 'Samarqand', 'Toshkent'],
    'kategoriya': ['IT', 'IT', 'Moliya', 'IT', 'Moliya', 'IT'],
    'xodim': ['Ali', 'Vali', 'Salim', 'Malika', 'Zarina', 'Bobur'],
    'maosh': [8000000, 6000000, 7000000, 5000000, 6500000, 9000000],
    'tajriba': [5, 3, 4, 2, 3, 7]
})
print("Ma'lumotlar:")
print(df)

# 1. Oddiy guruhlash
print("Shahar bo'yicha o'rtacha maosh:")
print(df.groupby('shahar')['maosh'].mean())

# 2. Bir nechta agregatsiya
print("Shahar bo'yicha statistika:")
print(df.groupby('shahar')['maosh'].agg(['sum', 'mean', 'count', 'min', 'max']))

# 3. Ko'p ustunli guruhlash
print("Shahar va kategoriya bo'yicha:")
print(df.groupby(['shahar', 'kategoriya'])['maosh'].mean())

# 4. Bir nechta ustun uchun agregatsiya
print("Shahar bo'yicha (maosh va tajriba):")
print(df.groupby('shahar')[['maosh', 'tajriba']].mean())

# 5. Turli ustunlar uchun turli funksiyalar
print("Turli agregatsiyalar:")
result = df.groupby('shahar').agg({
    'maosh': ['sum', 'mean'],
    'tajriba': 'mean',
    'xodim': 'count'
})
print(result)

# 6. Guruh o'lchamlari
print("Har bir shahardagi xodimlar soni:")
print(df.groupby('shahar').size())

# 7. Guruhlarni ko'rish
print("Guruhlar:")
for name, group in df.groupby('shahar'):
    print(f"{name}:")
    print(group)

# 8. Filtrlash bilan guruhlash
print("2+ xodimli shaharlar:")
print(df.groupby('shahar').filter(lambda x: len(x) >= 2))`
  },
  {
    id: 14,
    title: "Aggregations",
    titleUz: "Agregatsiyalar",
    description: "Statistik agregatsiya funksiyalari",
    icon: "📈",
    content: `**Agregatsiya funksiyalari:**
Ma'lumotlar ustida statistik hisob-kitoblar.

**Asosiy funksiyalar:**
- sum() - yig'indi
- mean() - o'rtacha
- median() - median (o'rta qiymat)
- std() - standart og'ish
- var() - dispersiya
- min() / max() - min va maks
- count() - soni
- nunique() - unikal qiymatlar soni

**describe():**
Barcha asosiy statistikani bir vaqtda ko'rsatadi.

**agg():**
Bir nechta agregatsiya funksiyasini qo'llash.`,
    code: `import pandas as pd

# Ma'lumot yaratish
df = pd.DataFrame({
    'mahsulot': ['Laptop', 'Telefon', 'Planshet', 'Monitor', 'Klaviatura'],
    'narx': [8000000, 4000000, 3000000, 2500000, 500000],
    'sotilgan': [15, 45, 30, 25, 100],
    'kategoriya': ['Kompyuter', 'Mobil', 'Mobil', 'Kompyuter', 'Kompyuter']
})
df['daromad'] = df['narx'] * df['sotilgan']
print("Ma'lumotlar:")
print(df)

# 1. Asosiy agregatsiyalar
print("=== Asosiy statistika ===")
print(f"Jami daromad: {df['daromad'].sum():,} so'm")
print(f"O'rtacha narx: {df['narx'].mean():,.0f} so'm")
print(f"Median narx: {df['narx'].median():,.0f} so'm")
print(f"Eng arzon: {df['narx'].min():,} so'm")
print(f"Eng qimmat: {df['narx'].max():,} so'm")

# 2. describe() - to'liq statistika
print("=== describe() natijasi ===")
print(df.describe())

# 3. Ustunlar bo'yicha agregatsiya
print("=== Ustun agregatsiyalari ===")
print(df[['narx', 'sotilgan', 'daromad']].agg(['sum', 'mean', 'std']))

# 4. Kategoriya bo'yicha agregatsiya
print("=== Kategoriya bo'yicha ===")
print(df.groupby('kategoriya').agg({
    'narx': 'mean',
    'sotilgan': 'sum',
    'daromad': 'sum'
}))

# 5. Unikal qiymatlar
print(f"Unikal kategoriyalar soni: {df['kategoriya'].nunique()}")
print(f"Kategoriyalar: {df['kategoriya'].unique()}")

# 6. Qiymat chastotalari
print("Kategoriyalar bo'yicha mahsulotlar soni:")
print(df['kategoriya'].value_counts())

# 7. Foiz ulushlar
print("Daromad ulushi (%):")
df['ulush'] = (df['daromad'] / df['daromad'].sum() * 100).round(1)
print(df[['mahsulot', 'daromad', 'ulush']])

# 8. Kumulyativ yig'indi
df_sorted = df.sort_values('daromad', ascending=False)
df_sorted['kumulyativ'] = df_sorted['daromad'].cumsum()
print("Kumulyativ daromad:")
print(df_sorted[['mahsulot', 'daromad', 'kumulyativ']])`
  },
  {
    id: 15,
    title: "Apply & Lambda",
    titleUz: "Apply va Lambda",
    description: "Maxsus funksiyalarni qo'llash",
    icon: "⚡",
    content: `**Apply nima?**
apply() metodi DataFrame yoki Series ga maxsus funksiya qo'llash imkonini beradi.

**Lambda nima?**
Lambda - bir qatorli anonim funksiya. Oddiy transformatsiyalar uchun qulay.

**Qo'llash turlari:**
1. **Series.apply()** - har bir elementga
2. **DataFrame.apply()** - har bir qator/ustun ga
3. **applymap()** - har bir elementga (DataFrame)

**axis parametri:**
- axis=0 - ustunlar bo'yicha (default)
- axis=1 - qatorlar bo'yicha`,
    code: `import pandas as pd

# Ma'lumot yaratish
df = pd.DataFrame({
    'ism': ['Ali', 'Vali', 'Salim', 'Malika'],
    'maosh': [5000000, 7000000, 4500000, 6000000],
    'yosh': [25, 30, 22, 28],
    'tajriba': [3, 7, 1, 5]
})
print("Asl ma'lumot:")
print(df)

# 1. Lambda bilan Series.apply()
print("Maosh mingta so'mda:")
df['maosh_ming'] = df['maosh'].apply(lambda x: x / 1000)
print(df)

# 2. Oddiy funksiya bilan apply
def daraja_aniqlash(maosh):
    if maosh >= 7000000:
        return 'Yuqori'
    elif maosh >= 5000000:
        return 'Orta'
    else:
        return 'Past'

df['daraja'] = df['maosh'].apply(daraja_aniqlash)
print("Maosh darajasi:")
print(df)

# 3. Bir nechta ustundan foydalanish (axis=1)
df['koeffitsient'] = df.apply(
    lambda row: row['maosh'] / row['yosh'], 
    axis=1
)
print("Maosh/Yosh koeffitsienti:")
print(df)

# 4. String ustunlarga apply
df['ism_uzunligi'] = df['ism'].apply(len)
print("Ism uzunligi:")
print(df)

# 5. Shartli o'zgartirish
df['bonus'] = df['tajriba'].apply(
    lambda x: 1000000 if x >= 5 else 500000
)
print("Bonus (tajribaga qarab):")
print(df)

# 6. map() - dictionary bilan
daraja_ball = {'Yuqori': 3, 'Orta': 2, 'Past': 1}
df['ball'] = df['daraja'].map(daraja_ball)
print("Daraja balli:")
print(df)

# 7. Murakkab funksiya
def xodim_tahlil(row):
    tajriba = row['tajriba']
    yosh = row['yosh']
    if tajriba >= 5 and yosh < 30:
        return 'Yulduz'
    elif tajriba >= 3:
        return 'Tajribali'
    else:
        return 'Yangi'

df['kategoriya'] = df.apply(xodim_tahlil, axis=1)
print("Xodim kategoriyasi:")
print(df[['ism', 'yosh', 'tajriba', 'kategoriya']])`
  },
  {
    id: 16,
    title: "Merge & Join",
    titleUz: "Merge va Join",
    description: "Jadvallarni birlashtirish",
    icon: "🔗",
    content: `**Jadvallarni birlashtirish usullari:**

1. **merge()** - SQL JOIN ga o'xshash
2. **concat()** - qator/ustun bo'yicha qo'shish
3. **join()** - indeks bo'yicha birlashtirish

**merge() turlari:**
- inner - faqat mos keluvchi qatorlar
- left - chap jadvalning barcha qatorlari
- right - o'ng jadvalning barcha qatorlari
- outer - barcha qatorlar

**Muhim parametrlar:**
- on - birlashtirish ustuni
- left_on, right_on - turli nom bo'lsa
- how - birlashtirish turi`,
    code: `import pandas as pd

# Xodimlar jadvali
xodimlar = pd.DataFrame({
    'id': [1, 2, 3, 4, 5],
    'ism': ['Ali', 'Vali', 'Salim', 'Malika', 'Zarina'],
    'bolim_id': [101, 102, 101, 103, 102]
})

# Bo'limlar jadvali
bolimlar = pd.DataFrame({
    'bolim_id': [101, 102, 103, 104],
    'bolim_nomi': ['IT', 'Moliya', 'Marketing', 'HR'],
    'manzil': ['1-qavat', '2-qavat', '3-qavat', '1-qavat']
})

print("Xodimlar:")
print(xodimlar)
print("Bo'limlar:")
print(bolimlar)

# 1. INNER JOIN (faqat mos keluvchi)
inner = pd.merge(xodimlar, bolimlar, on='bolim_id', how='inner')
print("=== INNER JOIN ===")
print(inner)

# 2. LEFT JOIN (barcha xodimlar)
left = pd.merge(xodimlar, bolimlar, on='bolim_id', how='left')
print("=== LEFT JOIN ===")
print(left)

# 3. RIGHT JOIN (barcha bo'limlar)
right = pd.merge(xodimlar, bolimlar, on='bolim_id', how='right')
print("=== RIGHT JOIN ===")
print(right)

# 4. OUTER JOIN (hammasi)
outer = pd.merge(xodimlar, bolimlar, on='bolim_id', how='outer')
print("=== OUTER JOIN ===")
print(outer)

# 5. Turli nomdagi ustunlar bilan merge
maoshlar = pd.DataFrame({
    'xodim_id': [1, 2, 3, 4, 5],
    'maosh': [5000000, 7000000, 4500000, 6000000, 5500000]
})
merged = pd.merge(xodimlar, maoshlar, left_on='id', right_on='xodim_id')
print("=== Turli ustun nomlari ===")
print(merged)

# 6. concat() - qatorlarni qo'shish
df1 = pd.DataFrame({'A': [1, 2], 'B': [3, 4]})
df2 = pd.DataFrame({'A': [5, 6], 'B': [7, 8]})
combined = pd.concat([df1, df2], ignore_index=True)
print("=== concat (qatorlar) ===")
print(combined)

# 7. concat() - ustunlarni qo'shish
combined_cols = pd.concat([df1, df2], axis=1)
print("=== concat (ustunlar) ===")
print(combined_cols)`
  },
  {
    id: 17,
    title: "Date & Time",
    titleUz: "Sana va Vaqt",
    description: "Sana va vaqt bilan ishlash",
    icon: "📅",
    content: `**Pandas da sana/vaqt:**
Pandas datetime turiga asoslangan kuchli vaqt funksiyalarini taqdim etadi.

**Asosiy funksiyalar:**
- pd.to_datetime() - stringni datetime ga aylantirish
- dt accessor - datetime atributlariga kirish
- date_range() - sana oralig'i yaratish

**dt accessor bilan:**
- .year, .month, .day
- .hour, .minute, .second
- .dayofweek, .dayofyear
- .weekday, .quarter

**Davr (Period):**
Vaqt oraliqlarini ifodalash uchun Period ishlatiladi.`,
    code: `import pandas as pd

# 1. Datetime yaratish
df = pd.DataFrame({
    'sana_str': ['2024-01-15', '2024-02-20', '2024-03-10', '2024-04-05'],
    'sotuv': [1500000, 2300000, 1800000, 2100000]
})
print("Asl ma'lumot:")
print(df)
print(df.dtypes)

# Stringni datetime ga aylantirish
df['sana'] = pd.to_datetime(df['sana_str'])
print("Datetime ga aylantirildi:")
print(df)
print(df.dtypes)

# 2. dt accessor bilan komponentlarni olish
df['yil'] = df['sana'].dt.year
df['oy'] = df['sana'].dt.month
df['kun'] = df['sana'].dt.day
df['hafta_kuni'] = df['sana'].dt.day_name()
df['chorak'] = df['sana'].dt.quarter
print("Sana komponentlari:")
print(df)

# 3. Sana oralig'i yaratish
sana_oraligi = pd.date_range(
    start='2024-01-01',
    end='2024-12-31',
    freq='ME'  # Oylik (Month End)
)
print("2024 yil oylari:")
print(sana_oraligi)

# 4. Sana bo'yicha filtrlash
print("2024 yil 1-2 oy:")
print(df[df['sana'].dt.month.isin([1, 2])])

# 5. Sana bo'yicha saralash
print("Sana bo'yicha saralangan:")
print(df.sort_values('sana'))

# 6. Sanalar orasidagi farq
df['bugun'] = pd.Timestamp.now()
df['farq_kunlar'] = (df['bugun'] - df['sana']).dt.days
print("Bugungacha kunlar:")
print(df[['sana', 'farq_kunlar']])

# 7. Oy bo'yicha guruhlash
sotuvlar = pd.DataFrame({
    'sana': pd.date_range('2024-01-01', periods=90, freq='D'),
    'sotuv': [100000 + i*1000 for i in range(90)]
})
oylik = sotuvlar.set_index('sana').resample('ME').sum()
print("Oylik sotuvlar:")
print(oylik)

# 8. Turli formatlar
print("Formatlash:")
print(df['sana'].dt.strftime('%d/%m/%Y'))
print(df['sana'].dt.strftime('%d-%b-%Y'))`
  },
  {
    id: 18,
    title: "Real-world Examples",
    titleUz: "Amaliy misollar",
    description: "Haqiqiy loyihalar bilan ishlash",
    icon: "🌍",
    content: `**Amaliy misollar:**

Bu darsda biz haqiqiy biznes stsenariylari bilan ishlaymiz:

1. **Sotuv tahlili** - do'kon sotuvlarini tahlil qilish
2. **Xodimlar tahlili** - HR ma'lumotlarini tahlil qilish
3. **Moliyaviy hisobot** - daromad va xarajatlar

Har bir misolda:
- Ma'lumotlarni yuklash
- Tozalash
- Tahlil qilish
- Xulosalar chiqarish`,
    code: `import pandas as pd

# ========== 1. SOTUV TAHLILI ==========
print("=" * 50)
print("SOTUV TAHLILI")
print("=" * 50)

sotuvlar = pd.DataFrame({
    'sana': pd.date_range('2024-01-01', periods=100, freq='D'),
    'mahsulot': ['Laptop', 'Telefon', 'Planshet', 'Quloqchin'] * 25,
    'miqdor': [2, 5, 3, 10, 1, 8, 4, 15, 3, 6] * 10,
    'narx': [8000000, 4000000, 3000000, 500000] * 25,
    'shahar': ['Toshkent', 'Samarqand', 'Buxoro', 'Toshkent'] * 25
})
sotuvlar['daromad'] = sotuvlar['miqdor'] * sotuvlar['narx']

print("Sotuvlar (birinchi 5 qator):")
print(sotuvlar.head())

# Mahsulot bo'yicha statistika
print("Mahsulot bo'yicha daromad:")
print(sotuvlar.groupby('mahsulot')['daromad'].agg(['sum', 'mean', 'count']))

# Shahar bo'yicha
print("Shahar bo'yicha sotuvlar:")
print(sotuvlar.groupby('shahar')['daromad'].sum().sort_values(ascending=False))

# ========== 2. XODIMLAR TAHLILI ==========
print("=" * 50)
print("XODIMLAR TAHLILI")
print("=" * 50)

xodimlar = pd.DataFrame({
    'ism': ['Ali', 'Vali', 'Salim', 'Malika', 'Zarina', 'Bobur', 'Dilnoza', 'Jasur'],
    'bolim': ['IT', 'IT', 'Moliya', 'Marketing', 'IT', 'Moliya', 'Marketing', 'IT'],
    'maosh': [8000000, 7000000, 6000000, 5500000, 7500000, 6500000, 5000000, 9000000],
    'yosh': [28, 32, 25, 27, 24, 35, 23, 30],
    'tajriba': [5, 8, 3, 4, 2, 10, 1, 7]
})

print("Xodimlar:")
print(xodimlar)

# Bo'lim bo'yicha statistika
print("Bo'lim bo'yicha o'rtacha maosh:")
print(xodimlar.groupby('bolim')['maosh'].mean().sort_values(ascending=False))

# Eng yuqori maoshli xodimlar
print("Top 3 maoshli xodim:")
print(xodimlar.nlargest(3, 'maosh')[['ism', 'bolim', 'maosh']])

# ========== 3. MOLIYAVIY HISOBOT ==========
print("=" * 50)
print("MOLIYAVIY HISOBOT")
print("=" * 50)

hisobot = pd.DataFrame({
    'oy': ['Yanvar', 'Fevral', 'Mart', 'Aprel', 'May', 'Iyun'],
    'daromad': [50000000, 55000000, 48000000, 62000000, 58000000, 65000000],
    'xarajat': [35000000, 38000000, 40000000, 42000000, 39000000, 41000000]
})
hisobot['foyda'] = hisobot['daromad'] - hisobot['xarajat']
hisobot['rentabellik'] = (hisobot['foyda'] / hisobot['daromad'] * 100).round(1)

print("Moliyaviy hisobot:")
print(hisobot)

print(f"Jami daromad: {hisobot['daromad'].sum():,} so'm")
print(f"Jami foyda: {hisobot['foyda'].sum():,} so'm")
print(f"O'rtacha rentabellik: {hisobot['rentabellik'].mean():.1f}%")`
  },
  {
    id: 19,
    title: "Mini Projects",
    titleUz: "Mini loyihalar",
    description: "Mustaqil loyihalar uchun topshiriqlar",
    icon: "🛠️",
    content: `**Mini loyihalar:**

Quyidagi loyihalarni mustaqil bajaring:

**Loyiha 1: Talabalar bazasi**
- Talabalar ma'lumotlarini yarating
- Baholar bo'yicha tahlil
- Eng yaxshi talabalarni toping

**Loyiha 2: Do'kon inventarizatsiyasi**
- Mahsulotlar ro'yxati
- Kam qolgan mahsulotlarni toping
- Umumiy qiymatni hisoblang

**Loyiha 3: Xarajatlar kuzatuvi**
- Kunlik xarajatlar
- Kategoriya bo'yicha tahlil
- Oylik hisobot`,
    code: `import pandas as pd

# ========== LOYIHA 1: TALABALAR BAZASI ==========
print("=" * 50)
print("LOYIHA 1: TALABALAR BAZASI")
print("=" * 50)

talabalar = pd.DataFrame({
    'id': range(1, 11),
    'ism': ['Ali', 'Vali', 'Salim', 'Malika', 'Zarina', 
            'Bobur', 'Dilnoza', 'Jasur', 'Nodira', 'Sardor'],
    'guruh': ['IT-21', 'IT-21', 'IT-22', 'IT-21', 'IT-22',
              'IT-22', 'IT-21', 'IT-22', 'IT-21', 'IT-22'],
    'matematika': [85, 92, 78, 95, 88, 72, 90, 68, 82, 75],
    'fizika': [80, 88, 82, 90, 85, 78, 92, 70, 86, 80],
    'dasturlash': [95, 90, 85, 88, 92, 80, 85, 75, 90, 82]
})

# O'rtacha baho
talabalar['ortacha'] = talabalar[['matematika', 'fizika', 'dasturlash']].mean(axis=1)

print("Talabalar (o'rtacha baho bilan):")
print(talabalar)

print("Top 3 talaba:")
print(talabalar.nlargest(3, 'ortacha')[['ism', 'guruh', 'ortacha']])

print("Guruh bo'yicha o'rtacha:")
print(talabalar.groupby('guruh')['ortacha'].mean())

# ========== LOYIHA 2: DO'KON INVENTARIZATSIYASI ==========
print("=" * 50)
print("LOYIHA 2: DO'KON INVENTARIZATSIYASI")
print("=" * 50)

inventar = pd.DataFrame({
    'mahsulot': ['Laptop', 'Telefon', 'Planshet', 'Monitor', 'Klaviatura',
                 'Sichqoncha', 'Quloqchin', 'Kabel', 'Sumka', 'Zaryadka'],
    'kategoriya': ['Kompyuter', 'Mobil', 'Mobil', 'Kompyuter', 'Aksessuar',
                   'Aksessuar', 'Aksessuar', 'Aksessuar', 'Aksessuar', 'Mobil'],
    'narx': [8000000, 4000000, 3000000, 2500000, 500000,
             200000, 800000, 50000, 300000, 150000],
    'soni': [5, 15, 8, 10, 30, 50, 20, 100, 25, 40],
    'min_soni': [3, 10, 5, 5, 20, 30, 15, 50, 15, 25]
})
inventar['qiymat'] = inventar['narx'] * inventar['soni']

print("Inventar:")
print(inventar)

# Kam qolgan mahsulotlar
kam_qolgan = inventar[inventar['soni'] <= inventar['min_soni']]
print("Kam qolgan mahsulotlar:")
print(kam_qolgan[['mahsulot', 'soni', 'min_soni']])

print(f"Umumiy inventar qiymati: {inventar['qiymat'].sum():,} so'm")

# ========== LOYIHA 3: XARAJATLAR KUZATUVI ==========
print("=" * 50)
print("LOYIHA 3: XARAJATLAR KUZATUVI")
print("=" * 50)

xarajatlar = pd.DataFrame({
    'sana': pd.date_range('2024-01-01', periods=30, freq='D'),
    'kategoriya': ['Oziq-ovqat', 'Transport', 'Kommunal', 'Oziq-ovqat', 'Kogilochar'] * 6,
    'summa': [50000, 20000, 300000, 80000, 100000,
              60000, 25000, 0, 70000, 150000] * 3
})

print("Xarajatlar (birinchi 10 ta):")
print(xarajatlar.head(10))

print("Kategoriya bo'yicha xarajatlar:")
print(xarajatlar.groupby('kategoriya')['summa'].sum().sort_values(ascending=False))

print(f"Jami xarajat: {xarajatlar['summa'].sum():,} so'm")
print(f"Kunlik o'rtacha: {xarajatlar['summa'].mean():,.0f} so'm")`
  },
  {
    id: 20,
    title: "Interview-style Tasks",
    titleUz: "Intervyu savollari",
    description: "Ish suhbatlari uchun topshiriqlar",
    icon: "💼",
    content: `**Intervyu savollari:**

Bu darsda ish suhbatlarida so'raladigan tipik Pandas savollarini ko'rib chiqamiz.

**Tez-tez so'raladigan savollar:**
1. DataFrame va Series farqi nima?
2. Dublikatlarni qanday topasiz?
3. NaN qiymatlarni qanday tozalaysiz?
4. GroupBy qanday ishlaydi?
5. Merge va Join farqi nima?

**Amaliy topshiriqlar:**
- Ma'lumotlarni yuklash va tozalash
- Statistik tahlil
- Ma'lumotlarni birlashtirish`,
    code: `import pandas as pd

# ========== SAVOL 1: DUBLIKATLARNI TOPISH ==========
print("SAVOL 1: Dublikatlarni toping va o'chiring")
print("-" * 40)

df = pd.DataFrame({
    'id': [1, 2, 2, 3, 4, 4, 4, 5],
    'nom': ['A', 'B', 'B', 'C', 'D', 'D', 'D', 'E']
})
print(f"Asl: {len(df)} qator")
print(df)

df_unique = df.drop_duplicates()
print(f"Dublikatlarsiz: {len(df_unique)} qator")
print(df_unique)

# ========== SAVOL 2: NAN BILAN ISHLASH ==========
print("SAVOL 2: NaN qiymatlarni to'ldiring")
print("-" * 40)

df = pd.DataFrame({
    'A': [1, None, 3, None, 5],
    'B': [None, 2, None, 4, 5],
    'C': ['x', 'y', None, 'z', None]
})
print("Asl (NaN li):")
print(df)

# Raqamlarni o'rtacha bilan, stringni boshqa qiymat bilan
df['A'] = df['A'].fillna(df['A'].mean())
df['B'] = df['B'].fillna(df['B'].median())
df['C'] = df['C'].fillna('Nomalum')
print("To'ldirilgan:")
print(df)

# ========== SAVOL 3: TOP N TOPISH ==========
print("SAVOL 3: Har bir kategoriyadan top 2 ni toping")
print("-" * 40)

df = pd.DataFrame({
    'kategoriya': ['A', 'A', 'A', 'B', 'B', 'B'],
    'qiymat': [10, 30, 20, 15, 25, 35]
})
print("Ma'lumot:")
print(df)

top2 = df.groupby('kategoriya').apply(
    lambda x: x.nlargest(2, 'qiymat'),
    include_groups=False
).reset_index(drop=True)
print("Har kategoriyadan top 2:")
print(top2)

# ========== SAVOL 4: PIVOT TABLE ==========
print("SAVOL 4: Pivot table yarating")
print("-" * 40)

sotuvlar = pd.DataFrame({
    'shahar': ['Toshkent', 'Samarqand', 'Toshkent', 'Buxoro', 'Samarqand'],
    'mahsulot': ['Laptop', 'Laptop', 'Telefon', 'Telefon', 'Telefon'],
    'sotuv': [5000000, 4500000, 3000000, 2800000, 3200000]
})
print("Ma'lumot:")
print(sotuvlar)

pivot = sotuvlar.pivot_table(
    values='sotuv', 
    index='shahar', 
    columns='mahsulot',
    aggfunc='sum',
    fill_value=0
)
print("Pivot table:")
print(pivot)

# ========== SAVOL 5: MURAKKAB FILTRLASH ==========
print("SAVOL 5: Murakkab shartlar bilan filtrlang")
print("-" * 40)

df = pd.DataFrame({
    'ism': ['Ali', 'Vali', 'Salim', 'Malika', 'Zarina'],
    'yosh': [25, 35, 28, 22, 30],
    'maosh': [5000000, 8000000, 6000000, 4500000, 7000000],
    'shahar': ['Toshkent', 'Samarqand', 'Toshkent', 'Buxoro', 'Toshkent']
})
print("Ma'lumot:")
print(df)

# Toshkentlik, yoshi 25-30, maoshi 5M dan yuqori
result = df[
    (df['shahar'] == 'Toshkent') & 
    (df['yosh'].between(25, 30)) & 
    (df['maosh'] > 5000000)
]
print("Filtr: Toshkentlik, 25-30 yosh, maosh > 5M:")
print(result)`
  },
  {
    id: 21,
    title: "Final Exam",
    titleUz: "Yakuniy imtihon",
    description: "Barcha mavzular bo'yicha test",
    icon: "🎓",
    content: `**Yakuniy imtihon:**

Bu imtihon barcha o'rganilgan mavzularni qamrab oladi.

**Baholash mezonlari:**
- Ma'lumotlarni yuklash va ko'rish - 10%
- Ma'lumotlarni tozalash - 20%
- Filtrlash va tanlash - 15%
- GroupBy va agregatsiya - 20%
- Merge va Join - 15%
- Yakuniy tahlil - 20%

**Topshiriq:**
Berilgan ma'lumotlarni to'liq tahlil qiling va xulosalar chiqaring.`,
    code: `import pandas as pd

# ========================================
#        YAKUNIY IMTIHON - PANDAS
#        Saddam Teacher @saddamtg
# ========================================

print("=" * 60)
print("       YAKUNIY IMTIHON - PANDAS FULL COURSE")
print("                  @saddamtg")
print("=" * 60)

# ===== 1. MA'LUMOTLARNI YARATISH (10%) =====
print("1. MA'LUMOTLARNI YARATISH")
print("-" * 40)

# Xodimlar
xodimlar = pd.DataFrame({
    'xodim_id': range(1, 11),
    'ism': ['Ali', 'Vali', 'Salim', 'Malika', 'Zarina',
            'Bobur', 'Dilnoza', 'Jasur', 'Nodira', 'Sardor'],
    'bolim_id': [1, 2, 1, 3, 2, 1, 3, 2, 1, 3],
    'maosh': [8000000, 6000000, 7500000, 5000000, 7000000,
              None, 5500000, 6500000, None, 4500000],
    'yosh': [28, 32, 25, 27, 24, 35, 23, 30, 29, 26],
    'ish_boshlash': ['2020-03-15', '2019-07-01', '2021-01-10', 
                    '2022-05-20', '2020-11-05', '2018-02-28',
                    '2023-03-01', '2019-09-15', '2021-08-20', '2022-12-01']
})

bolimlar = pd.DataFrame({
    'bolim_id': [1, 2, 3, 4],
    'bolim_nomi': ['IT', 'Moliya', 'Marketing', 'HR']
})

print(f"Xodimlar jadvali yaratildi: {xodimlar.shape}")
print(f"Bo'limlar jadvali yaratildi: {bolimlar.shape}")

# ===== 2. MA'LUMOTLARNI TOZALASH (20%) =====
print("2. MA'LUMOTLARNI TOZALASH")
print("-" * 40)

# NaN qiymatlarni tekshirish
print(f"NaN qiymatlar: {xodimlar.isna().sum().sum()}")

# NaN larni o'rtacha bilan to'ldirish
ortacha_maosh = xodimlar['maosh'].mean()
xodimlar['maosh'] = xodimlar['maosh'].fillna(ortacha_maosh)
print(f"NaN lar {ortacha_maosh:,.0f} bilan to'ldirildi")

# Sanani datetime ga aylantirish
xodimlar['ish_boshlash'] = pd.to_datetime(xodimlar['ish_boshlash'])

# ===== 3. MERGE - JADVALLARNI BIRLASHTIRISH (15%) =====
print("3. JADVALLARNI BIRLASHTIRISH")
print("-" * 40)

df = pd.merge(xodimlar, bolimlar, on='bolim_id', how='left')
print("Birlashtirilgan jadval:")
print(df[['ism', 'bolim_nomi', 'maosh']].head())

# ===== 4. YANGI USTUNLAR YARATISH (15%) =====
print("4. YANGI USTUNLAR YARATISH")
print("-" * 40)

# Tajriba (yillar)
df['tajriba_yil'] = (pd.Timestamp.now() - df['ish_boshlash']).dt.days // 365
print("Tajriba ustuni qo'shildi")

# Maosh darajasi
def daraja_aniqlash(maosh):
    if maosh >= 7000000:
        return 'Yuqori'
    elif maosh >= 5500000:
        return 'Orta'
    else:
        return 'Past'

df['daraja'] = df['maosh'].apply(daraja_aniqlash)
print("Daraja ustuni qo'shildi")

# ===== 5. GROUPBY VA AGREGATSIYA (20%) =====
print("5. BOLIM BO'YICHA TAHLIL")
print("-" * 40)

bolim_tahlil = df.groupby('bolim_nomi').agg({
    'maosh': ['mean', 'min', 'max'],
    'xodim_id': 'count',
    'tajriba_yil': 'mean'
}).round(0)
print(bolim_tahlil)

# ===== 6. YAKUNIY TAHLIL (20%) =====
print("6. YAKUNIY XULOSALAR")
print("=" * 40)

print(f"UMUMIY STATISTIKA:")
print(f"   Jami xodimlar: {len(df)}")
print(f"   O'rtacha maosh: {df['maosh'].mean():,.0f} so'm")
print(f"   O'rtacha tajriba: {df['tajriba_yil'].mean():.1f} yil")

print(f"TOP XODIM:")
top = df.loc[df['maosh'].idxmax()]
print(f"   {top['ism']} - {top['maosh']:,.0f} so'm ({top['bolim_nomi']})")

print(f"ENG KO'P MAOSHLI BO'LIM:")
top_bolim = df.groupby('bolim_nomi')['maosh'].mean().idxmax()
print(f"   {top_bolim}")

print("=" * 60)
print("     TABRIKLAYMIZ! PANDAS KURSINI YAKUNLADINGIZ!")
print("              Telegram: @saddamtg")
print("=" * 60)`
  }
];

export default lessons;
