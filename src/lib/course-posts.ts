/**
 * Workshop posts that ship with the codebase instead of the console.
 *
 * `npm run seed:course` publishes them (idempotent, keyed by slug). Bodies are
 * stored as sanitized HTML, so the reader, the TOC and the interactive islands
 * all behave exactly like a post written in the console. Every file they link is
 * copied under `public/course/<session>/` (assets are never hotlinked).
 */
export type CoursePost = {
  slug: string;
  title: string;
  excerpt: string;
  /** Banner in `public/images/blog`, rendered by the card and the hero. */
  coverUrl: string;
  author: string;
  tags: string[];
  publishedAt: string;
  contentHtml: string;
};

export const COURSE_POSTS: CoursePost[] = [
  {
    slug: "python-workshop-session-2",
    title: "کارگاه پایتون، جلسهٔ ۲: تابع، محیط مجازی و اولین کتابخانه",
    excerpt: "یادداشت جلسهٔ دوم کارگاه پایتون: مرور فشردهٔ جلسهٔ اول، دو نکتهٔ جاافتاده (!= و print)، و بعد توابع از def تا return و دامنه؛ همراه با ویدیوی جلسه.",
    author: "استودیو کدولوژی",
    tags: ["پایتون", "کارگاه", "آموزش برنامه‌نویسی"],
    coverUrl: "/images/blog/cover-python-session-2.svg",
    publishedAt: "2026-11-13T11:00:00+03:30",
    contentHtml: `<p>جلسهٔ دوم کارگاه پایتون یک مسیر مشخص داشت: تابع، بعد محیط مجازی، بعد <code>import</code> و آخر pandas. این صفحه یادداشت همان جلسه است و به همان ترتیبی نوشته شده که سر کلاس پیش رفتیم.</p>
<div data-embed="aparat" data-src="https://www.aparat.com/embed/cdre276"></div>
<p><a href="https://www.aparat.com/v/cdre276" title="تماشای ویدیوی جلسه در آپارات" target="_blank" rel="noopener noreferrer">تماشای ویدیو در آپارات</a> — اگر پخش‌کنندهٔ بالا باز نشد.</p>
<h2>قواعد کلاس</h2>
<ol>
<li><strong>هر کس جا ماند، دست بالا.</strong> امروز تندتر می‌رویم؛ سکوتِ شما برای من گران‌تر از سؤال‌تان است.</li>
<li><strong>تایپ کنید، کپی نکنید.</strong> مخصوصاً امروز که کدها کوتاه‌اند.</li>
<li><strong>خطا را از خط آخر بخوانید.</strong> جواب داخل خودش است.</li>
</ol>
<pre data-language="text"><code>تابع  →  محیط مجازی  →  import  →  pandas</code></pre>
<blockquote><p>«این ترتیب اتفاقی نیست. تا تابع را نفهمید، نمی‌فهمی کتابخانه چه چیزی به تو می‌دهد. تا محیط مجازی نداشته باشی، نصب کتابخانه یا کار نمی‌کند یا جایی نصب می‌شود که پیدایش نمی‌کنی. و تا <code>import</code> را نفهمی، <code>pandas</code> فقط یک کلمهٔ قشنگ است.»</p></blockquote>
<h3>سه چیزی که آخر امروز باید بتوانید</h3>
<ol>
<li>یک تابع بنویسید که <strong>مقدار برگرداند</strong> (نه فقط چاپ کند).</li>
<li>برای پروژهٔ خودتان یک <strong>محیط مجازی</strong> بسازید و <code>pandas</code> را داخلش نصب کنید.</li>
<li>یک جدول کوچک را در <code>pandas</code> بسازید و <strong>میانگین یک ستون</strong> را بگیرید.</li>
</ol>
<hr />
<h2>بخش ۱ — مرور جلسهٔ ۱</h2>
<blockquote><p>«هر چه جلسهٔ قبل نوشتیم، امروز در ده خط از نو می‌نویسیم. اگر یادتان رفته، بهترین خبر است: قرار است همین‌جا یاد بیاید.»</p></blockquote>
<h3>۱.۱ متغیر، لیست، دیکشنری، شرط، حلقه — در یک نفس</h3>
<pre data-language="python"><code># ---------- متغیر و نوع ----------
city = "Tehran"
pm25 = 48.3
n_days = 30
is_valid = True

print(city, pm25, n_days, is_valid)
print(type(pm25))

# ---------- لیست: یک ستون از جدول ----------
cities = ["Tehran", "Isfahan", "Tabriz"]
daily = [64, 88, 45, 102, 51, 77, 39]

print(cities[0], cities[-1], len(cities))
print(sum(daily) / len(daily))

# ---------- دیکشنری: یک ردیف از جدول ----------
station = {"city": "Tehran", "pm25": 48.3}
print(station["city"])
print(station.get("so2", "not measured"))

# ---------- شرط ----------
if pm25 &gt; 75:
    print("above the limit")
elif pm25 &gt; 35:
    print("between 35 and 75")
else:
    print("low")

# ---------- حلقه ----------
for v in daily:
    if v &gt; 75:
        print("high day:", v)</code></pre>
<blockquote><p>«<code>cities[0]</code> اولین عضو است، چون شمارش از صفر شروع می‌شود. <code>cities[-1]</code> آخرین عضو است. <code>len</code> تعداد را می‌دهد. <code>sum(daily) / len(daily)</code> میانگین است، بدون هیچ کتابخانه‌ای.»</p><p>«دیکشنری با <strong>اسم</strong> به داده می‌رسد، لیست با <strong>ترتیب</strong>. همین دو، دو نمای یک جدول‌اند: لیست = ستون، دیکشنری = ردیف. امروز می‌بینید که pandas همین دو را در یک شیء جمع می‌کند.»</p></blockquote>
<h3>۱.۲ هرم</h3>
<p>روی تخته، چهار خط بنویسید و بپرسید هر خط چه می‌کند:</p>
<pre data-language="python"><code>n = 5

for i in range(1, n + 1):
    spaces = n - i
    stars = 2 * i - 1
    print(" " * spaces + "*" * stars)</code></pre>
<blockquote><p>«چرا <code>2*i - 1</code>؟ چون ستاره‌ها ۱، ۳، ۵، ۷، ۹ هستند. هر عدد فرد، دو برابر جایش منهای یک. و چرا <code>range(1, n + 1)</code>؟ چون <code>n</code> خودش داخل بازه نیست. این «یکی کم» را جلسهٔ قبل دیدید.»</p></blockquote>
<p>اگر کسی سطح ۵ را انجام داده بود، همین را داخل تابع نشان دهید — و این کلیف‌هنگر بخش بعد:</p>
<pre data-language="python"><code>def pyramid(n, char="*"):
    for i in range(1, n + 1):
        print(" " * (n - i) + char * (2 * i - 1))

pyramid(3)
pyramid(5, "#")
pyramid(0)</code></pre>
<blockquote><p>«همین سه خط، وقتی داخل تابع می‌رود، می‌شود یک <strong>ابزار</strong>: یک بار می‌نویسید، هر جا و با هر اندازه صدا می‌زنید. کار امروز دقیقاً همین است: از «کدی که کار می‌کند» به «کدی که می‌شود دوباره استفاده کرد».»</p></blockquote>
<h3>چک‌پوینت — پیش‌بینی، بدون اجرا</h3>
<table><thead><tr><th>عبارت</th><th>خروجی</th><th>چرا</th></tr></thead><tbody><tr><td><code>daily[0]</code></td><td><code>64</code></td><td>شمارش از صفر</td></tr><tr><td><code>len(daily)</code></td><td><code>7</code></td><td>هفت عضو</td></tr><tr><td><code>sorted(daily)[0]</code></td><td><code>39</code></td><td>کوچک‌ترین</td></tr><tr><td><code>daily[7]</code></td><td><code>IndexError</code></td><td>ایندکس ۷ وجود ندارد (۰ تا ۶)</td></tr><tr><td><code>station["so2"]</code></td><td><code>KeyError</code></td><td>کلید تعریف نشده</td></tr><tr><td><code>pm25 &gt; 35</code></td><td><code>True</code></td><td>مقایسه، بولی می‌دهد</td></tr></tbody></table>
<hr />
<h2>بخش ۲ — دو چیزی که جلسهٔ قبل جا افتاد</h2>
<h3>۲.۱ <code>!=</code> — «برابر نیست»</h3>
<p>اول یک یادآوری:</p>
<pre data-language="python"><code>pm25 = 48.3

print(pm25 == 48.3)     # True  — «برابر است؟»
print(pm25 != 48.3)     # False — «برابر نیست؟»</code></pre>
<blockquote><p>«<code>=</code> یعنی «بگذار». <code>==</code> یعنی «برابر است؟». و <code>!=</code> یعنی «برابر نیست؟». علامت تعجب، همان «نه» است: هر جا <code>!</code> دیدید، یک «نه» در جمله هست.»</p></blockquote>
<p>بعد در شرط استفاده کنید:</p>
<pre data-language="python"><code>city = "Tehran"

if city != "Isfahan":
    print("this is not Isfahan")

if city == "Tehran":
    print("this is Tehran")</code></pre>
<blockquote><p>«در فارسی می‌گوییم «اگر شهر اصفهان نبود». در پایتون می‌شود <code>!=</code>.»</p></blockquote>
<p>حالا <code>not</code> را اضافه کنید — دو راه برای گفتن یک چیز:</p>
<pre data-language="python"><code>print(pm25 != 48.3)        # False
print(not (pm25 == 48.3))  # False — همان بالا، با «نه»ی بیرونی
print(not (pm25 &gt; 75))     # True  — معادل pm25 &lt;= 75</code></pre>
<blockquote><p>«<code>not</code> کل نتیجهٔ یک شرط را برمی‌گرداند. <code>pm25 != 48.3</code> و <code>not (pm25 == 48.3)</code> یکی‌اند. کدام را بنویسید؟ آن که خواناتر است. کد برای انسان نوشته می‌شود، اتفاقاً برای کامپیوتر هم اجرا می‌شود.»</p></blockquote>
<p>و دو عملگر عضویت که خیلی به کار می‌آیند:</p>
<pre data-language="python"><code>print("Tehran" in ["Tehran", "Isfahan"])    # True
print("so2" not in {"pm25": 48.3})          # True</code></pre>
<blockquote><p>«<code>in</code> می‌پرسد «آیا داخل این مجموعه هست؟». <code>not in</code> می‌پرسد «آیا نیست؟». جلسهٔ قبل <code>in</code> را دیدید ولی رویش نایستادیم. با <code>!=</code> یک خانواده‌اند: همه‌شان یک سؤال بله/خیر می‌پرسند و جوابشان <code>True</code> یا <code>False</code> است.»</p></blockquote>
<p>یک نکتهٔ اضافه که همین‌جا جا دارد — زنجیرهٔ مقایسه:</p>
<pre data-language="python"><code>print(15 &lt;= pm25 &lt; 35)     # False</code></pre>
<blockquote><p>«در پایتون می‌شود دو مقایسه را پشت هم نوشت و معنی‌اش همان «بین ۱۵ و ۳۵» است. در بیشتر زبان‌ها این خطا است؛ در پایتون کار می‌کند. جلسهٔ قبل در تمرین‌ها بود، امروز بالاخره معنی‌اش را می‌دانید.»</p></blockquote>
<h3>۲.۲ <code>print</code> و خط جدید</h3>
<blockquote><p>«دیروز در هرم، از <code>end=""</code> استفاده کردیم و من فقط گفتم «یعنی خط جدید نزن». حالا می‌خواهم بدانید چرا. <code>print</code> دو تنظیم پنهان دارد که تا حالا ندیده‌اید.»</p></blockquote>
<pre data-language="python"><code>print("a", "b")
print("a", "b", sep="-")
print("a", "b", sep="")</code></pre>
<blockquote><p>«بین چیزهایی که به <code>print</code> می‌دهید، پیش‌فرض یک فاصله گذاشته می‌شود. <code>sep</code> همان فاصله است؛ عوضش کنید، جداکننده عوض می‌شود.»</p></blockquote>
<p>بعد سراغ خط جدید بروید:</p>
<pre data-language="python"><code>print("first line")
print("second line")
print("third line", end="")
print(" — ادامه‌ی همان خط")</code></pre>
<blockquote><p>«<code>print</code> بعد از چاپ، پیش‌فرض یک <code>\\n</code> می‌گذارد؛ <code>\\n</code> یعنی «برو خط بعد». <code>end</code> همان چیزی است که <strong>بعد از</strong> چاپ می‌آید. <code>end=""</code> یعنی «هیچ چیز نگذار»، پس چاپ بعدی روی همان خط می‌نشیند. این همان ترفندی است که در سطح ۲ هرم، پنج ستاره را در یک خط چسباند.»</p></blockquote>
<p>حالا <code>\\n</code> را مستقیم نشان دهید:</p>
<pre data-language="python"><code>print("line1\\nline2")          # دو خط
print("name\\tvalue")           # tab بین دو کلمه
print()                        # یک خط خالی</code></pre>
<blockquote><p>«<code>\\n</code> و <code>\\t</code> داخل متن معنی خاص دارند: <code>\\n</code> خط جدید، <code>\\t</code> فاصلهٔ tab. اگر بخواهید خودِ <code>\\n</code> را چاپ کنید (که معمولاً نمی‌خواهید)، باید دوبار بنویسید. این را فعلاً لازم ندارید.»</p></blockquote>
<p>و ترکیب هر دو تنظیم:</p>
<pre data-language="python"><code>for i in range(5):
    print(i, end=" ")
print()          # آخرش یک خط جدید، وگرنه خروجی بعدی می‌چسبد</code></pre>
<blockquote><p>«این الگو را زیاد می‌بینید: چیزی را با <code>end=" "</code> پشت هم چاپ می‌کنند، بعد یک <code>print()</code> خالی می‌زنند تا خط تمام شود. <code>print()</code> خالی یعنی «یک خط جدید».»</p></blockquote>
<h3>چک‌پوینت — پیش‌بینی</h3>
<table><thead><tr><th>دستور</th><th>خروجی</th></tr></thead><tbody><tr><td><code>print("a", "b")</code></td><td><code>a b</code></td></tr><tr><td><code>print("a", "b", sep="-")</code></td><td><code>a-b</code></td></tr><tr><td><code>print("x", end="")</code> بعد <code>print("y")</code></td><td><code>xy</code> در یک خط</td></tr><tr><td><code>print("a\\nb")</code></td><td>دو خط: <code>a</code> و <code>b</code></td></tr><tr><td><code>print(5 != 5)</code></td><td><code>False</code></td></tr><tr><td><code>print(not (5 &gt; 3))</code></td><td><code>False</code></td></tr></tbody></table>
<hr />
<h2>بخش ۳ — توابع</h2>
<h3>۳.۱ دردی که تابع درمانش می‌کند</h3>
<pre data-language="python"><code>pm25_a = 48.3
pm25_b = 83.7

if pm25_a &lt; 15:
    cat_a = "Good"
elif pm25_a &lt; 35:
    cat_a = "Moderate"
elif pm25_a &lt; 75:
    cat_a = "Unhealthy for sensitive groups"
else:
    cat_a = "Unhealthy"

if pm25_b &lt; 15:
    cat_b = "Good"
elif pm25_b &lt; 35:
    cat_b = "Moderate"
elif pm25_b &lt; 75:
    cat_b = "Unhealthy for sensitive groups"
else:
    cat_b = "Unhealthy"

print(cat_a, "|", cat_b)</code></pre>
<blockquote><p>«دو شهر، دوازده خط. اگر بیست ایستگاه داشتیم؟ دویست و چهل خط. و اگر فردا آستانه‌ها عوض می‌شد، باید بیست جا را دستی عوض می‌کردیم — و حتماً یکی را جا می‌گذاشتیم.»</p><p>«همین‌جاست که تابع معنی پیدا می‌کند: <strong>یک بار بنویس، هر جا استفاده کن</strong>. یک جا آستانه‌ها را نگه می‌داری، بیست جا فقط صدایش می‌زنی.»</p></blockquote>
<h3>۳.۲ کالبد تابع</h3>
<pre data-language="python"><code>def aqi_category(pm25):
    if pm25 &lt; 15:
        return "Good"
    elif pm25 &lt; 35:
        return "Moderate"
    elif pm25 &lt; 75:
        return "Unhealthy for sensitive groups"
    return "Unhealthy"

print(aqi_category(12))
print(aqi_category(48))
print(aqi_category(90))</code></pre>
<table><thead><tr><th>جزء</th><th>در کد</th><th>معنی</th></tr></thead><tbody><tr><td><code>def</code></td><td><code>def</code></td><td>«دارم یک تابع تعریف می‌کنم»</td></tr><tr><td>اسم</td><td><code>aqi_category</code></td><td>خودتان انتخاب می‌کنید؛ فعل یا اسمِ کار</td></tr><tr><td>پرانتز</td><td><code>(pm25)</code></td><td>ورودی‌ها این‌جا</td></tr><tr><td>پارامتر</td><td><code>pm25</code></td><td>اسم ورودی، <strong>داخل</strong> تعریف</td></tr><tr><td>دونقطه</td><td><code>:</code></td><td>«بدنه از این‌جا شروع می‌شود»</td></tr><tr><td>تو رفتگی</td><td>۴ فاصله</td><td>بدنهٔ تابع</td></tr><tr><td><code>return</code></td><td><code>return "Good"</code></td><td>«این را تحویل بده و تمام»</td></tr></tbody></table>
<blockquote><p>«دو لحظه دارد و این را خوب بفهمید: لحظهٔ <strong>ساختن</strong> (<code>def</code>) و لحظهٔ <strong>استفاده</strong> (صدا زدن). تا صدا نزنید، هیچ اتفاقی نمی‌افتد. تابع مثل دستور پختن است که در کشو گذاشته‌اید؛ تا بازش نکنید، غذایی پخته نمی‌شود.»</p><p>«و توجه: اسم تابع را با پرانتز صدا می‌زنیم: <code>aqi_category(48)</code>. اگر پرانتز را جا بگذارید و بنویسید <code>print(aqi_category)</code>، پایتون خودِ تابع را چاپ می‌کند، نه نتیجه‌اش — یک چیزی شبیه <code>&lt;function aqi_category at 0x...&gt;</code>. این را امروز از چند نفر می‌بینم.»</p></blockquote>
<h3>۳.۳ پارامتر و آرگومان — همان چیز، دو اسم</h3>
<pre data-language="python"><code>def greet(city):
    print("Studying air quality in", city)

greet("Tehran")
greet("Ahvaz")</code></pre>
<h3>۳.۴ <code>return</code> در برابر <code>print</code> — مهم‌ترین پنج دقیقهٔ امروز</h3>
<p>این را آهسته بگویید و روی تخته بنویسید:</p>
<pre data-language="python"><code>def double_print(x):
    print(x * 2)

def double_return(x):
    return x * 2

a = double_print(5)     # چاپ می‌کند
b = double_return(5)    # چاپ نمی‌کند، برمی‌گرداند

print("a =", a)         # None
print("b =", b)         # 10</code></pre>
<blockquote><p>«<code>double_print</code> جواب را بلند می‌گوید و می‌رود. <code>double_return</code> جواب را <strong>تحویل می‌دهد</strong>. <code>None</code> در پایتون یعنی «هیچ چیز». اگر تابعی <code>return</code> نداشته باشد، پایتون در آخر خودش <code>None</code> برمی‌گرداند. پس هر جا <code>None</code> دیدید، تقریباً همیشه یعنی <code>return</code> جا افتاده.»</p></blockquote>
<pre data-language="python"><code>def mean_print(values):
    print(sum(values) / len(values))

def mean_return(values):
    return sum(values) / len(values)

daily = [64, 88, 45, 102, 51, 77, 39]

m1 = mean_print(daily)      # 66.57... چاپ می‌شود
print(m1 * 2)               # TypeError: NoneType

m2 = mean_return(daily)
print(m2 * 2)               # 133.14...</code></pre>
<blockquote><p>«تابعی که فقط <code>print</code> دارد، برای محاسبه بی‌فایده است. نمی‌شود نتیجه‌اش را جمع کرد، مقایسه کرد، یا به تابع دیگری داد. <code>print</code> برای <strong>انسان</strong> است؛ <code>return</code> برای <strong>برنامه</strong>.»</p><p>«قاعدهٔ سرانگشتی: اگر می‌خواهید فقط ببینید چه خبر است، <code>print</code>. اگر می‌خواهید با نتیجه کار کنید، <code>return</code>. و اگر شک داشتید، <code>return</code> — چون همیشه می‌شود بعداً <code>print</code>ش کرد.»</p></blockquote>
<h3>۳.۵ مقدار پیش‌فرض و آرگومان نام‌دار</h3>
<pre data-language="python"><code>def report(city, pm25, unit="ug/m3"):
    return f"{city}: {pm25:.1f} {unit}"

print(report("Tehran", 48.3))
print(report("Tehran", 48.3, "mg/m3"))
print(report(pm25=48.3, city="Tehran"))</code></pre>
<blockquote><p>«<code>unit</code> پیش‌فرض دارد. اگر ندهید، <code>ug/m3</code> می‌شود؛ اگر بدهید، همان را می‌گیرد. خط سوم، <strong>آرگومان نام‌دار</strong> است: اسم پارامتر را می‌نویسید و ترتیب دیگر مهم نیست. این شکل را در کتابخانه‌ها زیاد می‌بینید، چون بعضی توابع ده پارامتر دارند و کسی ترتیبشان را حفظ نمی‌کند.»</p><p>«یک هشدار: پارامترهای پیش‌فرض باید <strong>آخر</strong> باشند. <code>def f(a=1, b)</code> خطا می‌دهد، چون پایتون نمی‌داند <code>b</code> را از کجا بخواند.»</p></blockquote>
<h3>۳.۶ چند مقدار برگرداندن، و مستندکردن</h3>
<pre data-language="python"><code>def min_max(values):
    """کمینه و بیشینه را با هم برمی‌گرداند."""
    return min(values), max(values)

low, high = min_max(daily)
print(low, high)</code></pre>
<blockquote><p>«<code>return</code> می‌تواند چند مقدار برگرداند؛ در واقع یک تاپل برمی‌گرداند و شما هم‌زمان بازش می‌کنید. <code>min_max</code> در یک رفت‌وبرگشت، دو جواب می‌دهد — به‌جای اینکه دو تابع جدا بنویسیم.»</p></blockquote>
<h3>۳.۷ دامنه (scope) — در سه خط</h3>
<pre data-language="python"><code>x = 100

def change_local():
    x = 5
    return x

print("inside:", change_local())   # 5
print("outside:", x)               # 100</code></pre>
<blockquote><p>«متغیری که داخل تابع تعریف شود، بیرون دیده نمی‌شود. داخل تابع، آدم تازه‌ای است که فقط کار خودش را می‌داند. تابع می‌تواند از بیرون <strong>بخواند</strong>، ولی اگر خودش با <code>=</code> چیزی بسازد، آن چیز مال خودش است.»</p><p>«یک <code>global</code> هم وجود دارد که با آن می‌شود بیرون را عوض کرد؛ امروز یاد نمی‌گیریم، چون تقریباً همیشه نشانهٔ طراحی بد است. اگر جایی دیدید، بدانید چه خبر است.»</p></blockquote>
<h3>۳.۸ تابع که تابع صدا می‌زند — کد واقعی</h3>
<pre data-language="python"><code>def mean(values):
    if len(values) == 0:
        return None
    return sum(values) / len(values)

def is_above_limit(value, limit=75):
    return value &gt; limit

def describe(values, limit=75):
    m = mean(values)
    high = 0
    for v in values:
        if is_above_limit(v, limit):
            high += 1
    return f"mean={m:.1f}, days above {limit}: {high}"

print(describe(daily))
print(describe(daily, 50))</code></pre>
<blockquote><p>«<code>high += 1</code> یعنی <code>high = high + 1</code>. شکل کوتاه‌شده است؛ امروز اول می‌بینید. بقیه‌اش همان الگوی جمع‌کننده‌ی جلسهٔ قبل است.»</p><p>«و نکتهٔ <code>len(values) == 0</code>: اگر لیست خالی بیاید، <code>sum/len</code> تقسیم بر صفر می‌شود و برنامه می‌خوابد. یک خط محافظ گذاشتیم. این همان «حالت مرزی» است که در هرم با <code>n = 0</code> دیدید — و همان چیزی است که در نقد کدِ دیگران، و بعداً کدِ ایجنت، می‌پرسیم.»</p></blockquote>
<h3>۳.۹ خطاهای رایج توابع</h3>
<table><thead><tr><th>نشانه</th><th>علت</th><th>درستش</th></tr></thead><tbody><tr><td><code>NameError: name 'greet' is not defined</code></td><td>تابع را <strong>بعد</strong> از صدا زدن تعریف کرده‌اید، یا اسم غلط است</td><td><code>def</code> باید بالاتر از صدا زدن باشد</td></tr><tr><td><code>SyntaxError</code> روی خط <code>def</code></td><td>دونقطه جا افتاده</td><td><code>def greet(city):</code></td></tr><tr><td><code>IndentationError</code></td><td>بدنه تو نرفته</td><td>خط‌های زیر <code>def</code> را چهار فاصله جلو ببرید</td></tr><tr><td><code>TypeError: greet() missing 1 required positional argument</code></td><td>بدون ورودی صدا زده‌اید</td><td><code>greet("Tehran")</code></td></tr><tr><td>خروجی <code>None</code></td><td><code>return</code> ندارد یا مسیر <code>return</code> را رد کرده</td><td>همه‌ی شاخه‌ها <code>return</code> داشته باشند</td></tr><tr><td>چیزی چاپ نمی‌شود</td><td><code>return</code> دارد ولی شما فقط <code>print</code> انتظار داشتید</td><td><code>print(tabee(...))</code></td></tr><tr><td><code>&lt;function f at 0x...&gt;</code> چاپ می‌شود</td><td>پرانتز صدا زدن جا افتاده</td><td><code>f(3)</code> نه <code>f</code></td></tr></tbody></table>
<h3>۳.۱۰ تمرین کلاسی — سه دقیقه</h3>
<blockquote><p>«تابعی بنویسید به اسم <code>is_good(pm25)</code> که اگر مقدار زیر ۱۵ بود <code>True</code> و وگرنه <code>False</code> برگرداند. بعد در یک حلقه، تعداد روزهای «خوب» را در <code>daily</code> بشمارید. سه دقیقه؛ بعد یکی نشان می‌دهد.»</p></blockquote>
<p>جواب مرجع:</p>
<pre data-language="python"><code>def is_good(pm25):
    return pm25 &lt; 15

count = 0
for v in daily:
    if is_good(v):
        count += 1
print("good days:", count)</code></pre>
<p>دو خطای رایج را همان‌جا بگیرید: <code>return pm25 &lt; 15</code> را به <code>if</code> تبدیل نکنید (لازم نیست، خودِ مقایسه بولی است)، و <code>if is_good(v) == True:</code> ننویسید (اضافی است؛ <code>if is_good(v):</code> کافی است).</p>
<h3>چک‌پوینت</h3>
<p>بپرسید: «<code>aqi_category(90)</code> چه می‌دهد؟» باید <code>Unhealthy</code> باشد.</p>
<p>اگر کسی <code>Unhealthy for sensitive groups</code> گرفت، ترتیب <code>elif</code>هایش غلط است — همان درس جلسهٔ قبل. همین‌جا یک بار دیگر نشان دهید: شرط <code>pm25 &lt; 75</code> را بالای همه بگذارید و ببینید مقدار ۹۰ هم در آن گیر می‌کند.</p>`,
  },
  {
    slug: "python-workshop-session-1",
    title: "کارگاه پایتون، جلسهٔ ۱: از print تا هرم",
    excerpt: "یادداشت کامل جلسهٔ اول کارگاه پایتون: از print و متغیر تا حلقه و تابع، همراه با ویدیوی جلسه، همهٔ فایل‌های کلاس و توضیح قدم‌به‌قدم آزمایشگاه هرم.",
    author: "استودیو کدولوژی",
    tags: ["پایتون", "کارگاه", "آموزش برنامه‌نویسی"],
    coverUrl: "/images/blog/cover-python-session.svg",
    publishedAt: "2026-11-07T11:00:00+03:30",
    contentHtml: "<p>جلسهٔ اول کارگاه پایتون با یک سؤال شروع شد: «یک برنامه، اصلاً چیست؟» ۲۴۰ دقیقه بعد، آخرین چیزی که روی تخته ماند یک هرم از ستاره بود. بین این دو، پایتون را نصب کردیم، اولین <code>print</code> را زدیم، متغیر ساختیم، لیست و دیکشنری دیدیم، با <code>if</code> تصمیم گرفتیم، با <code>for</code> تکرار کردیم، تابع نوشتیم و خواندن خطا را با هم تمرین کردیم.</p>\n<p>اگر آنجا بودید، این‌ها همان یادداشت‌های سر کلاس است. اگر نبودید هم چیزی از دست نداده‌اید: ویدیو را ببینید یا از همین‌جا شروع کنید، هیچ پیش‌نیازی ندارد. فایل‌های جلسه را هم پایین همین صفحه برای خواندن و دانلود گذاشته‌ام.</p>\n<div data-embed=\"aparat\" data-src=\"https://www.aparat.com/video/video/embed/videohash/woh65a0/vt/frame\"></div>\n<p><a href=\"https://www.aparat.com/v/woh65a0\" title=\"تماشای ویدیوی جلسه در آپارات\" target=\"_blank\" rel=\"noopener noreferrer\">تماشای ویدیو در آپارات</a> — اگر پخش‌کننده بالا باز نشد.</p>\n<h2>برنامهٔ جلسه</h2>\n<p>برنامهٔ جلسه را از قبل چیده بودم تا با دو استراحت همه‌چیز جا شود. جدول زیر همان برنامه است و بخش‌های متنی صفحه هم به همان ترتیب پیش می‌روند.</p>\n<table><thead><tr><th>دقیقه</th><th>بخش</th><th>ماده‌ی آموزشی</th></tr></thead><tbody><tr><td>۰–۱۰</td><td>۱. کامپیوتر چطور کار می‌کند؛ کدنویسی چیست</td><td>همین پرونده</td></tr><tr><td>۱۰–۳۸</td><td>۲. نصب و اولین اجرا</td><td>راهنمای نصب (روی پرده)، <code>demos/00_hello.py</code></td></tr><tr><td>۳۸–۶۶</td><td>۳. print، input، متغیر، نوع مقدار</td><td><code>demos/01</code>، <code>demos/02</code></td></tr><tr><td>۶۶–۷۸</td><td>۴. لیست — «ستون جدول»</td><td><code>demos/03_lists.py</code></td></tr><tr><td>۷۸–۹۰</td><td>۵. دیکشنری — «ردیف جدول»</td><td><code>demos/04_dicts.py</code></td></tr><tr><td>۹۰–۱۰۰</td><td><strong>استراحت</strong></td><td></td></tr><tr><td>۱۰۰–۱۲۰</td><td>۶. شرط‌ها</td><td><code>demos/05_conditions.py</code></td></tr><tr><td>۱۲۰–۱۴۵</td><td>۷. حلقه‌ی for</td><td><code>demos/06_loops.py</code></td></tr><tr><td>۱۴۵–۱۶۵</td><td>۸. تابع و import</td><td><code>demos/07_functions_and_imports.py</code></td></tr><tr><td>۱۶۵–۱۷۵</td><td>۹. خواندن خطاها</td><td><code>demos/08_tracebacks.py</code></td></tr><tr><td>۱۷۵–۲۰۰</td><td>۱۰. آزمایشگاه هرم</td><td><code>lab/pyramids/</code></td></tr><tr><td>۲۰۰–۲۱۰</td><td><strong>استراحت</strong></td><td></td></tr><tr><td>۲۱۰–۲۲۵</td><td>۱۱. تیزر Kilo Code</td><td><code>kilocode/teaser.md</code></td></tr><tr><td>۲۲۵–۲۴۰</td><td>۱۲. جمع‌بندی، تکلیف، بازخورد</td><td>همین پرونده</td></tr></tbody></table>\n<p>مسیرهایی که در ستون آخر می‌بینید، نام فایل‌های همان کلاس است؛ همهٔ فایل‌ها با همین نام‌ها در بخش «فایل‌ها و برگه‌های کلاس» پایین برای خواندن و دانلود گذاشته شده‌اند.</p>\n<h2>بخش ۱ — کامپیوتر چطور کار می‌کند و کدنویسی چیست</h2>\n<p>ده دقیقهٔ اول فقط دربارهٔ همین حرف زدیم: برنامه اصلاً چیست، و چرا خطا چیزی نیست که از آن بترسیم.</p>\n<h4>۱.۱ چرا این‌جا هستیم</h4>\n<blockquote><p>«تا امروز هر بار با کامپیوتر کار کرده‌اید، از نرم‌افزاری استفاده کرده‌اید که یک نفر دیگر نوشته است. از امروز شما آن یک نفر هستید. برنامه‌نویسی هم چیز غریبی نیست؛ شبیه همان کاری است که سال‌ها در آزمایشگاه می‌کنید: نوشتن دستور کار، دقیق و بدون ابهام.»</p></blockquote>\n<h2>بخش ۲ — نصب و اولین اجرا</h2>\n<p>هدف این بخش ساده بود: تا آخر آن، هر کس باید یک <code>hello.py</code> روی لپ‌تاپ خودش اجرا می‌کرد. حدود نیم ساعت طول کشید.</p>\n<h4>۲.۱ مسیر نصب</h4>\n<p>راهنمای نصب را روی پرده باز کردم و قدم‌به‌قدم جلو رفتیم. سه نکته را همان اول گفتم:</p>\n<blockquote><p>۱. «صفحه‌ی اول نصب، یک تیک دارد: <strong>Add python.exe to PATH</strong>. اگر این تیک را نزدید، <code>python</code> در ترمینال شناخته نمی‌شود و باید نصب را تعمیر کنید. این تنها تله‌ی واقعی این نصب است.»</p><p>۲. «از Anaconda و Microsoft Store استفاده نمی‌کنیم. نسخه‌ی رسمی python.org ساده‌تر است و در جلسهٔ ۲ که محیط مجازی می‌سازیم، همان را لازم داریم.»</p><p>۳. «نصب پیش‌فرض python.org به‌صورت per-user انجام می‌شود و به دسترسی admin نیاز ندارد. فقط تیک «Install launcher for all users» را نزنید.»</p></blockquote>\n<h4>۲.۲ تأیید نصب</h4>\n<p>بعد همه با هم در <code>cmd</code> همین را زدیم:</p>\n<pre data-language=\"python\"><code>python --version</code></pre>\n<blockquote><p>«اگر <code>Python 3.12.x</code> آمد، تمام است. اگر خطای <code>not recognized</code> گرفتید، تیک PATH جا افتاده و نصب باید تعمیر شود.»</p></blockquote>\n<p>و بعد از آن:</p>\n<pre data-language=\"python\"><code>python -c \"print('setup is working')\"</code></pre>\n<h4>۲.۳ VS Code و اولین فایل</h4>\n<ol><li>یک پوشهٔ <code>python-workshop</code> ساختیم و در VS Code بازش کردیم (<code>File → Open Folder</code>).</li><li>فایل <code>hello.py</code> را با این محتوا ساختیم:<pre data-language=\"python\"><code>print(\"Hello, Python!\")\nprint(\"2 + 3 =\", 2 + 3)</code></pre></li><li><code>Ctrl+S</code> و بعد دکمه‌ی ▶ (یا <code>Ctrl+F5</code>)؛ اولین خروجی هر کس روی صفحهٔ خودش آمد.</li></ol>\n<blockquote><p>«اگر دکمه‌ی ▶ خاکستری باشد یا خطا بدهد، <code>Ctrl+Shift+P</code> و بعد <code>Python: Select Interpreter</code> و Python 3.12؛ همین را همان‌جا برای چند نفر انجام دادیم و درست شد.»</p></blockquote>\n<h2>بخش ۳ — print، input، متغیر، نوع مقدار</h2>\n<h4>۳.۱ چاپ و متن</h4>\n<pre data-language=\"python\"><code>print(\"Hello, Python!\")\nprint(\"PM2.5 guideline:\", 15, \"ug/m3\")\nprint(\"2 + 3 =\", 2 + 3)\nprint(\"2 + 3\")     # این یکی متن است، نه محاسبه</code></pre>\n<blockquote><p>«چیزی که داخل <code>\" \"</code> است، متن است؛ هر چیزی بیرونش، کد. <code>print</code> چند چیز را با هم چاپ می‌کند و بینشان فاصله می‌گذارد.»</p></blockquote>\n<h4>۳.۲ متغیر و نوع</h4>\n<pre data-language=\"python\"><code>city       = \"Tehran\"\npm25       = 48.3\nn_stations = 12\nis_valid   = True\n\nprint(city, pm25, n_stations, is_valid)\nprint(type(city), type(pm25), type(n_stations), type(is_valid))</code></pre>\n<blockquote><p>«متغیر یک <strong>برچسب</strong> است روی یک مقدار. <code>pm25 = 48.3</code> یعنی «هر جا <code>pm25</code> دیدی، ۴۸.۳ را بگذار». اسم را خودتان انتخاب می‌کنید؛ اسم خوب، نیمی از خوانایی کد است.»</p></blockquote>\n<p>چهار نوع امروز: <code>str</code>، <code>int</code>، <code>float</code>، <code>bool</code>. <code>type()</code> ابزار بازرسی است و از اینجا به بعد زیاد سراغش می‌رویم.</p>\n<p>هشدار عملی:</p>\n<blockquote><p>«اعداد را با صفحه‌کلید فارسی تایپ نکنید. <code>۴۸.۳</code> برای پایتون عدد نیست؛ <code>SyntaxError</code> می‌گیرید. همیشه انگلیسی.»</p></blockquote>\n<h4>۳.۳ حساب و تبدیل</h4>\n<pre data-language=\"python\"><code>a = 10\nb = 4\nprint(a + b, a - b, a * b)\nprint(a / b)     # 2.5  تقسیم همیشه اعشاری است\nprint(a // b)    # 2    تقسیم صحیح\nprint(a % b)     # 2    باقیمانده\nprint(a ** b)    # توان\n\npm25_mg = pm25 / 1000\nprint(\"pm25 in mg/m3:\", pm25_mg)\n\nprint(int(\"42\") + 1)\nprint(str(75) + \" ug/m3\")\nprint(int(3.99))     # 3 — برش، نه گرد کردن</code></pre>\n<h4>۳.۴ ورودی و f-string</h4>\n<pre data-language=\"python\"><code>city = input(\"City: \")\npm25_text = input(\"PM2.5 (ug/m3): \")\nprint(type(pm25_text))          # str !\n\npm25 = float(pm25_text)\nprint(f\"{city}: PM2.5 = {pm25:.1f} ug/m3\")</code></pre>\n<blockquote><p>«<code>input()</code> همیشه <strong>متن</strong> برمی‌گرداند، حتی اگر کاربر عدد بزند. تا تبدیل نکنید، نمی‌توانید جمع بزنید. این شایع‌ترین خطای هفته‌ی اول است.»</p></blockquote>\n<p>خطای کلاسیک را همان‌جا زنده نشان دادم: <code>int(\"48.3\")</code> → <code>ValueError</code>. در فایل <code>02</code> هم به‌صورت کامنت هست.</p>\n<h4>لحظه‌های پیش‌بینی</h4>\n<p>قبل از اجرا پرسیدم و چند جواب از کلاس گرفتم:</p>\n<table><thead><tr><th>عبارت</th><th>جواب</th><th>چرا مهم است</th></tr></thead><tbody><tr><td><code>0.1 + 0.2</code></td><td><code>0.30000000000000004</code></td><td>کامپیوتر اعشار را دقیق نگه نمی‌دارد</td></tr><tr><td><code>10 / 4</code></td><td><code>2.5</code></td><td><code>/</code> همیشه اعشاری</td></tr><tr><td><code>\"3\" + \"4\"</code></td><td><code>\"34\"</code></td><td>متن + متن = چسباندن</td></tr><tr><td><code>int(\"48.3\")</code></td><td><code>ValueError</code></td><td><code>int</code> اعشار نمی‌پذیرد</td></tr></tbody></table>\n<h4>چک‌پوینت</h4>\n<blockquote><p>«برنامه‌ای که اسم شهر و PM2.5 را بگیرد و یک جمله‌ی کامل چاپ کند. سه دقیقه وقت داشتند و بعد دو نفر نتیجه را نشان دادند.»</p></blockquote>\n<h2>بخش ۴ — لیست: «ستون جدول»</h2>\n<pre data-language=\"python\"><code>cities = [\"Tehran\", \"Isfahan\", \"Tabriz\", \"Ahvaz\", \"Shiraz\"]\n\nprint(cities[0])      # Tehran — شمارش از صفر\nprint(cities[-1])     # Shiraz — از آخر\nprint(len(cities))    # 5\nprint(cities[0:3])    # سه تای اول\ncities.append(\"Qom\")</code></pre>\n<pre data-language=\"python\"><code>daily_pm25 = [64, 88, 45, 102, 51, 77, 39]\nprint(sum(daily_pm25) / len(daily_pm25))\nprint(max(daily_pm25), min(daily_pm25), sorted(daily_pm25))</code></pre>\n<blockquote><p>«یک ستون از جدول، یک لیست است. در جلسه‌ی ۲، همین ستون‌ها می‌شوند ستون‌های یک <code>DataFrame</code> در pandas. اگر این را امروز بفهمید، جلسه‌ی ۲ برایتان مرور است، نه شروع.»</p></blockquote>\n<p>بعد پرسیدم <code>cities[5]</code> چه می‌دهد و چرا؛ جواب <code>IndexError</code> بود، چون این لیست پنج عضو دارد (۰ تا ۴).</p>\n<p>چک‌پوینت کوچک: میانگین <code>[12, 18, 25, 30]</code> را بدون حلقه و فقط با <code>sum</code> و <code>len</code> حساب کردند.</p>\n<h2>بخش ۵ — دیکشنری: «ردیف جدول»</h2>\n<pre data-language=\"python\"><code>station = {\"city\": \"Tehran\", \"pm25\": 48.3, \"n_days\": 30}\n\nprint(station[\"city\"])\nstation[\"pm25\"] = 52.0          # به‌روزرسانی\nstation[\"pm10\"] = 91.4          # کلید جدید\nprint(station.keys(), station.values())\nprint(station.get(\"so2\", \"not measured\"))</code></pre>\n<pre data-language=\"python\"><code>stations = {\n    \"Tehran\":  {\"pm25\": 48.3, \"pm10\": 91.4},\n    \"Ahvaz\":   {\"pm25\": 83.7, \"pm10\": 140.2},\n}\nprint(stations[\"Ahvaz\"][\"pm10\"])</code></pre>\n<blockquote><p>«یک ردیف جدول، یک دیکشنری است: هر ستون یک کلید. لیست به ترتیب اهمیت می‌دهد، دیکشنری به <strong>اسم</strong>. فردا در pandas، هر ردیف داده همین شکل است.»</p></blockquote>\n<p>قبل از اجرا هم دو سؤال پرسیدم: <code>len(stations)</code> چند است، و <code>stations[\"Ahvaz\"][\"pm25\"]</code> چه می‌دهد.</p>\n<p>چک‌پوینت: هر کس شیراز را با <code>pm25 = 39.1</code> به <code>stations</code> اضافه کرد.</p>\n<h2>استراحت — ۱۰ دقیقه</h2>\n<h2>بخش ۶ — شرط‌ها: if / elif / else</h2>\n<p>بیست دقیقه برای شرط‌ها وقت گذاشتیم. چیزی که آخر این بخش باید جا افتاده باشد این است که چرا ترتیب شرط‌ها مهم است.</p>\n<h4>۶.۱ مقایسه و بولی</h4>\n<pre data-language=\"python\"><code>pm25 = 48.3\nprint(pm25 &gt; 35)      # True\nprint(pm25 &lt;= 75)\nprint(pm25 == 48.3)   # دو مساوی برای مقایسه</code></pre>\n<blockquote><p>«مقایسه همیشه <code>True</code> یا <code>False</code> می‌دهد. این نوع، <code>bool</code> است — همان که در بخش ۳ دیدیم.»</p></blockquote>\n<h4>۶.۲ if / else</h4>\n<pre data-language=\"python\"><code>if pm25 &gt; 75:\n    print(\"Above the national 24h limit\")\nelse:\n    print(\"Below the limit\")</code></pre>\n<blockquote><p>«دو چیز این‌جا مقدس است: <strong>دونقطه</strong> و <strong>تو رفتگی</strong>. تو رفتگی در پایتون تزئین نیست؛ جزو دستور است. اگر چهار فاصله را کم کنید، پایتون نمی‌فهمد چه چیزی داخل شرط است.»</p></blockquote>\n<h4>۶.۳ زنجیره‌ی elif</h4>\n<pre data-language=\"python\"><code>if pm25 &lt; 15:\n    category = \"Good (WHO guideline)\"\nelif pm25 &lt; 35:\n    category = \"Moderate\"\nelif pm25 &lt; 75:\n    category = \"Unhealthy for sensitive groups\"\nelse:\n    category = \"Unhealthy\"\n\nprint(\"category:\", category)</code></pre>\n<blockquote><p>«فقط <strong>اولین</strong> شرطی که درست باشد اجرا می‌شود و بقیه رد می‌شوند. برای همین ترتیب مهم است: اگر اول <code>pm25 &lt; 75</code> را بنویسید، مقدار ۱۰ هم در آن گیر می‌کند و دسته‌ی «خوب» هرگز دیده نمی‌شود. این را امتحان می‌کنیم.»</p></blockquote>\n<p>همان‌جا ترتیب را عوض کردیم و خروجی را برای <code>pm25 = 12</code> دیدیم.</p>\n<blockquote><p>«آستانه‌های این‌جا ساده‌شده و برای تمرین‌اند. در جلسه‌ی ۲ با استاندارد واقعی و داده‌ی واقعی کار می‌کنیم.»</p></blockquote>\n<h4>۶.۴ and / or / not / in</h4>\n<pre data-language=\"python\"><code>is_high = pm25 &gt; 35\nhas_data = True\nprint(is_high and has_data)\nprint(is_high or has_data)\nprint(not is_high)\nprint(\"Tehran\" in [\"Tehran\", \"Isfahan\"])</code></pre>\n<h4>۶.۵ دو خطای رایج</h4>\n<pre data-language=\"python\"><code># if pm25 = 50:        -&gt; SyntaxError\n# if pm25 &gt; 50\n#     print(\"high\")    -&gt; SyntaxError</code></pre>\n<blockquote><p>«<code>=</code> یعنی «بگذار» و <code>==</code> یعنی «برابر است؟». دونقطه را هم یادتان باشد؛ این دو، نیمی از خطاهای امروز بود.»</p></blockquote>\n<h4>چک‌پوینت</h4>\n<blockquote><p>«مقدار <code>pm25</code> را به ۱۲، بعد ۳۰، بعد ۹۰ تغییر دادیم و هر بار <strong>قبل از اجرا</strong> حدس زدیم کدام دسته چاپ می‌شود.»</p></blockquote>\n<h2>بخش ۷ — حلقه‌ی for</h2>\n<h4>۷.۱ پیمایش لیست</h4>\n<pre data-language=\"python\"><code>cities = [\"Tehran\", \"Isfahan\", \"Tabriz\"]\n\nfor city in cities:\n    print(\"city:\", city)</code></pre>\n<blockquote><p>«حلقه یعنی: این کار را برای هر عضو تکرار کن، بدون خستگی و بدون جا انداختن. <code>city</code> هر بار مقدار عضو بعدی را می‌گیرد. اسمش را هر چه بگذارید مهم نیست، ولی <code>city</code> می‌گوید چه چیزی است.»</p></blockquote>\n<h4>۷.۲ range</h4>\n<pre data-language=\"python\"><code>for i in range(5):        # 0 1 2 3 4\n    print(i)\n\nfor i in range(1, 6):     # 1 2 3 4 5\n    print(i)\n\nfor i in range(0, 10, 2): # 0 2 4 6 8\n    print(i)</code></pre>\n<blockquote><p>«<code>range(5)</code> از صفر شروع می‌کند و پنج عدد می‌دهد؛ عدد ۵ خودش داخل نیست. این «یکی کم» کلاسیک است و بعداً در هرم به کارمان می‌آید.»</p></blockquote>\n<h4>۷.۳ الگوی جمع‌کننده</h4>\n<pre data-language=\"python\"><code>daily = [64, 88, 45, 102, 51, 77, 39]\n\ntotal = 0\nfor v in daily:\n    total = total + v\nprint(\"mean =\", total / len(daily))</code></pre>\n<blockquote><p>«این الگو را یادتان باشد: <strong>قبل از حلقه صفر، داخل حلقه جمع، بعد از حلقه استفاده</strong>. با همین سه خط، میانگین، تعداد روزهای بالای حد، و بیشینه را می‌شود حساب کرد.»</p></blockquote>\n<pre data-language=\"python\"><code>count = 0\nfor v in daily:\n    if v &gt; 75:\n        count = count + 1\n\nlargest = daily[0]\nfor v in daily:\n    if v &gt; largest:\n        largest = v</code></pre>\n<h4>۷.۴ دیکشنری در حلقه</h4>\n<pre data-language=\"python\"><code>pm25_by_city = {\"Tehran\": 48.3, \"Isfahan\": 61.2, \"Ahvaz\": 83.7}\nfor name, value in pm25_by_city.items():\n    print(name, \"-&gt;\", value)</code></pre>\n<h4>۷.۵ break و continue</h4>\n<pre data-language=\"python\"><code>for v in daily:\n    if v &gt; 100:\n        print(\"first above 100:\", v)\n        break\n\nfor v in daily:\n    if v &lt; 50:\n        continue\n    print(\"above 50:\", v)</code></pre>\n<blockquote><p>«<code>break</code> از حلقه بیرون می‌آید؛ <code>continue</code> این دور را رد می‌کند. کم استفاده کنید — بیشتر وقت‌ها <code>if</code> کافی است.»</p></blockquote>\n<h4>۷.۶ حلقه‌ی تودرتو</h4>\n<pre data-language=\"python\"><code>for row in range(3):\n    for col in range(3):\n        print(\"*\", end=\"\")\n    print()</code></pre>\n<blockquote><p>«دو حلقه، دو شمارش مستقل: یکی ردیف، یکی ستون. <code>end=\"\"</code> می‌گوید بعد از چاپ، خط جدید نزن. <code>print()</code> خالی، خط را تمام می‌کند. این هشت خط، دقیقاً همان چیزی بود که در آزمایشگاه هرم لازم داشتیم.»</p></blockquote>\n<h2>بخش ۸ — تابع و import</h2>\n<h4>۸.۱ چرا تابع</h4>\n<pre data-language=\"python\"><code>def aqi_category(pm25):\n    if pm25 &lt; 15:\n        return \"Good\"\n    elif pm25 &lt; 35:\n        return \"Moderate\"\n    elif pm25 &lt; 75:\n        return \"Unhealthy for sensitive groups\"\n    return \"Unhealthy\"</code></pre>\n<blockquote><p>«تا الان هر بار می‌خواستید دسته‌بندی کنید، باید همان شش خط را کپی می‌کردید. تابع یعنی <strong>یک بار بنویس، هر جا استفاده کن</strong>. اسمش را می‌گذاریم، ورودی می‌دهیم، خروجی می‌گیریم.»</p></blockquote>\n<h4>۸.۲ پارامتر و آرگومان</h4>\n<pre data-language=\"python\"><code>def greet(city):\n    print(\"Studying air quality in\", city)\n\ngreet(\"Tehran\")\ngreet(\"Ahvaz\")</code></pre>\n<blockquote><p>«<code>city</code> اسم پارامتر است، داخل تعریف. <code>\"Tehran\"</code> آرگومان است، هنگام صدا زدن. همان چیز، دو اسم در دو لحظه.»</p></blockquote>\n<h4>۸.۳ return در برابر print — مهم‌ترین نکته‌ی امروز</h4>\n<pre data-language=\"python\"><code>def double_print(x):\n    print(x * 2)\n\ndef double_return(x):\n    return x * 2\n\nr1 = double_print(5)   # چاپ می‌کند\nr2 = double_return(5)  # برمی‌گرداند\n\nprint(r1)   # None\nprint(r2)   # 10</code></pre>\n<blockquote><p>«تابعی که فقط <code>print</code> دارد، با دنیای بیرون حرف نمی‌زند؛ مثل کسی که جواب را بلند می‌گوید و می‌رود. <code>return</code> جواب را <strong>تحویل می‌دهد</strong>. اگر می‌خواهید نتیجه را در جای دیگری استفاده کنید، <code>return</code> لازم است. اگر <code>None</code> دیدید، تقریباً همیشه یعنی <code>return</code> جا افتاده.»</p></blockquote>\n<h4>۸.۴ مقدار پیش‌فرض، دامنه، مستند</h4>\n<pre data-language=\"python\"><code>def report(city, unit=\"ug/m3\"):\n    \"\"\"یک خط گزارش برمی‌گرداند.\"\"\"\n    return f\"{city}: 48.3 {unit}\"\n\nprint(report(\"Tehran\"))\nprint(report(\"Tehran\", \"mg/m3\"))</code></pre>\n<blockquote><p>«<code>unit</code> پیش‌فرض دارد؛ اگر ندهید، <code>ug/m3</code> می‌شود. دامنه (scope) ساده است: متغیری که داخل تابع تعریف شود، بیرون دیده نمی‌شود.»</p></blockquote>\n<h4>۸.۵ import و venv</h4>\n<pre data-language=\"python\"><code>import math\nprint(math.sqrt(16), math.pi)\n\nfrom random import randint\nprint(randint(1, 6))\n\nimport statistics\ndaily = [64, 88, 45, 102, 51, 77, 39]\nprint(statistics.mean(daily), statistics.median(daily))</code></pre>\n<blockquote><p>«لازم نیست همه چیز را خودتان بنویسید. <code>import</code> یعنی «کد کسی دیگر را بیاور». <code>math.sqrt</code> یعنی «تابع <code>sqrt</code> از ماژول <code>math</code>». و در جلسات بعد، <code>import pandas</code> بزرگ‌ترین «کسی دیگر» خواهد بود.»</p></blockquote>\n<h4>۸.۶ ترکیب</h4>\n<pre data-language=\"python\"><code>stations = {\"Tehran\": 48.3, \"Isfahan\": 61.2, \"Ahvaz\": 83.7}\nfor city, value in stations.items():\n    print(city, \"-&gt;\", aqi_category(value))</code></pre>\n<blockquote><p>«حلقه + تابع + دیکشنری. سه چیزی که امروز یاد گرفتید، در سه خط. این شکل، همان شکلی است که ایجنت‌ها هم تولید می‌کنند — و فردا باید بتوانید قضاوتش کنید.»</p></blockquote>\n<h4>چک‌پوینت</h4>\n<p>آخر بخش پرسیدم <code>aqi_category(90)</code> چه می‌دهد؛ جواب درست <code>Unhealthy</code> است. هر کس «Unhealthy for sensitive groups» گرفت، ترتیب <code>elif</code>هایش غلط بود — همان درس بخش ۶.۳.</p>\n<h2>بخش ۹ — خواندن خطاها</h2>\n<h4>۹.۱ کالبدشکافی</h4>\n<p>روی پرده این را نوشتم:</p>\n<pre data-language=\"text\"><code>Traceback (most recent call last):\n  File \"broken.py\", line 3, in &lt;module&gt;\n    print(cities[5])\n         ~~~~~~^\nIndexError: list index out of range</code></pre>\n<blockquote><p>«از <strong>پایین</strong> شروع می‌کنیم. خط آخر دو چیز دارد: نوع خطا (<code>IndexError</code>) و توضیح (<code>list index out of range</code>). بالاتر، محل خطا: فایل، شماره‌ی خط، و علامت <code>^</code> که دقیقاً کجای خط را نشان می‌دهد.</p><p>این ترتیب عمدی است: مهم‌ترین اطلاعات آخر است.»</p></blockquote>\n<h4>۹.۲ چهار خطا، زنده</h4>\n<p>یک فایل <code>broken.py</code> گذاشتم کنار و عمداً یکی‌یکی شکستیمش.</p>\n<table><thead><tr><th>کاری که می‌کنید</th><th>خطا</th><th>جمله‌ای که همان‌جا گفتم</th></tr></thead><tbody><tr><td><code>if pm25 = 50:</code></td><td><code>SyntaxError</code></td><td>«جمله‌بندی غلط. <code>=</code> را با <code>==</code> عوض کن.»</td></tr><tr><td>بدنه‌ی <code>for</code> را بی‌تو رفتگی بنویسید</td><td><code>IndentationError</code></td><td>«پایتون از تو رفتگی می‌فهمد چه چیزی داخل حلقه است.»</td></tr><tr><td><code>print(pm_25)</code></td><td><code>NameError</code></td><td>«اسم ناشناس: نه اسم را غلط نوشتی، نه تعریفش نکردی.»</td></tr><tr><td><code>int(input(...))</code> با ورودی <code>48.3</code></td><td><code>ValueError</code></td><td>«مقدار قابل تبدیل نیست. <code>int</code> اعشار نمی‌پذیرد.»</td></tr></tbody></table>\n<h4>۹.۳ واژه‌نامه‌ی پیام‌های انگلیسی</h4>\n<blockquote><p>«پیام‌ها انگلیسی‌اند، ولی فقط چند کلمه‌ی تکراری دارند: <code>not defined</code> یعنی تعریف نشده؛ <code>invalid syntax</code> یعنی جمله‌بندی غلط؛ <code>expected</code> یعنی این‌جا چیزی کم است؛ <code>unsupported</code> یعنی این نوع را نمی‌پذیرم؛ <code>out of range</code> یعنی بیرون از محدوده. بقیه‌اش را می‌شود حدس زد.»</p></blockquote>\n<h2>بخش ۱۰ — آزمایشگاه هرم</h2>\n<h4>۱۰.۱ صورت مسئله</h4>\n<p>فایل <code>lab/pyramids/pyramid_starter.py</code> را باز کردیم و <code>README.md</code> را با هم خواندیم.</p>\n<blockquote><p>«پنج سطح داریم، هر سطح یک ویرایش کوچک روی سطح قبلی. سطح ۱ و ۲ حل شده‌اند. سطح ۳ و ۴ و ۵ با شماست. قاعده: <strong>از صفر ننویسید؛ کد کارکننده را تغییر دهید.</strong> این مهارت اصلی برنامه‌نویسی است — همان کاری که فردا از ایجنت هم می‌خواهید بکند.»</p></blockquote>\n<p>قاعده‌ها را هم گفتم: دو نفره کار کنید، قبل از اجرا پیش‌بینی کنید، و خطا را بلند بخوانید.</p>\n<h2>آزمایشگاه هرم، ساده و قدم‌به‌قدم</h2>\n<p>آخرین کار جلسه یک تمرین کوتاه بود: با حلقه یک هرم از ستاره بکشیم. خیلی‌ها همان‌جا فهمیدند حلقه واقعاً چه کار می‌کند، چون خروجی هر خط را با چشم می‌بینند. اگر آن ده دقیقه برایتان سریع گذشت، اینجا آرام‌ترش می‌کنیم.</p>\n<p>هدف این است که برای <code>n</code> خط، شکلی مثل این چاپ شود:</p>\n<pre data-language=\"text\"><code>    *\n   ***\n  *****\n *******\n*********</code></pre>\n<p>به هر خط نگاه کنید؛ سه چیز با هم عوض می‌شود:</p>\n<ul>\n<li>شمارهٔ خط: از ۱ شروع می‌کنیم، پس خط‌ها ۱ تا ۵ هستند.</li>\n<li>تعداد فاصله‌های اول خط: ۴، ۳، ۲، ۱، ۰ — هر خط یکی کمتر از قبلی.</li>\n<li>تعداد ستاره‌ها: ۱، ۳، ۵، ۷، ۹ — هر خط دو تا بیشتر از قبلی.</li>\n</ul>\n<table><thead><tr><th>خط (i)</th><th>فاصله (n - i)</th><th>ستاره (2 * i - 1)</th></tr></thead><tbody><tr><td>۱</td><td>۴</td><td>۱</td></tr><tr><td>۲</td><td>۳</td><td>۳</td></tr><tr><td>۳</td><td>۲</td><td>۵</td></tr><tr><td>۴</td><td>۱</td><td>۷</td></tr><tr><td>۵</td><td>۰</td><td>۹</td></tr></tbody></table>\n<p>پس کار هر خط فقط این است: کمی فاصله، بعد چند ستاره، بعد برو خط بعد. در پایتون هر دوی این‌ها یک ضرب ساده‌اند: پنجره را که با <code>for</code> می‌شماریم، برای هر خط دو عدد حساب می‌کنیم و متن را در آن عدد ضرب می‌کنیم.</p>\n<pre data-language=\"python\"><code>def pyramid(n, star=\"*\"):\n    for i in range(1, n + 1):\n        spaces = n - i\n        stars = 2 * i - 1\n        print(\" \" * spaces + star * stars)\n\npyramid(5)\npyramid(5, \"#\")</code></pre>\n<p>سه چیز در این کد تازه است و هر سه هم ساده‌اند:</p>\n<ul>\n<li><code>\" \" * 4</code> یعنی «چهار فاصله پشت سر هم»: پایتون متن را در یک عدد ضرب می‌کند و متن تکرار می‌شود. <code>star * stars</code> هم همین کار را با ستاره می‌کند.</li>\n<li><code>range(1, n + 1)</code> از ۱ تا خودِ <code>n</code> می‌شمارد؛ عدد آخر حساب نمی‌شود، برای همین <code>n + 1</code> نوشتیم.</li>\n<li>هر دو تکه در یک <code>print</code> و با <code>+</code> به هم چسبیده‌اند؛ اگر با کاما جدا بنویسید، پایتون یک فاصلهٔ اضافه بینشان می‌گذارد و هرم کج می‌شود.</li>\n</ul>\n<p>چرا <code>2 * i - 1</code> و نه <code>i * 2</code>؟ چون خط اول باید ۱ ستاره داشته باشد، نه ۲. خط اول با <code>i = 1</code> عدد ۱ می‌دهد، خط دوم ۳، خط سوم ۵؛ دقیقاً همان ۱، ۳، ۵، ۷، ۹.</p>\n<h3>چه وقت تمرین تمام است؟</h3>\n<ul>\n<li><code>pyramid(5)</code> پنج خط هرم درست چاپ می‌کند.</li>\n<li><code>pyramid(5, \"#\")</code> همان هرم را با <code>#</code> می‌سازد.</li>\n<li><code>pyramid(0)</code> هیچ چیز چاپ نمی‌کند و خطا هم نمی‌دهد (چون حلقه اصلاً اجرا نمی‌شود).</li>\n<li>می‌توانید با جملهٔ خودتان توضیح بدهید چرا تعداد ستاره‌ها <code>2 * i - 1</code> است.</li>\n</ul>\n<h3>سه خطای رایج</h3>\n<ol>\n<li>نوشتن <code>i * 2</code> به‌جای <code>2 * i - 1</code>: خط اول دو ستاره می‌شود و هرم کج درمی‌آید.</li>\n<li>فراموش کردن فاصله‌ها: هرم به دیوار سمت چپ می‌چسبد و شکل مثلث می‌شود.</li>\n<li>چاپ کردن فاصله‌ها و ستاره‌ها در دو <code>print</code> جدا: هر کدام در یک خط می‌افتد و هرم دو برابر ارتفاع پیدا می‌کند.</li>\n</ol>\n<div data-callout=\"tip\" data-callout-title=\"فایل شروع آماده است\"><p data-callout-title>فایل شروع آماده است</p><div data-callout-body><p>برگهٔ آزمایشگاه پنج سطح دارد: در سطح ۱ با دست پنج خط ستاره می‌نویسید، در سطح ۲ همان پنج خط را با یک <code>print</code> می‌زنید، سطح ۳ مثلث راست‌گوشه است، سطح ۴ همین هرم و سطح ۵ همین هرم را داخل تابع می‌برید. فایل <code>pyramid_starter.py</code> (پایین) سطح ۱ تا ۳ را حل کرده و جای فرمول‌های سطح ۴ را با <code>TODO</code> علامت زده است؛ اگر گیر کردید، از همان‌جا ادامه بدهید.</p></div></div>\n<p>اگر خواستید بیشتر بروید: هرم وارونه (از پهن به باریک)، لوزی (هرم + هرم وارونه) و جدول ضرب <code>n × n</code> با دو حلقهٔ تو در تو، هر سه با همین ابزارها ساخته می‌شوند.</p>\n<h2>فایل‌ها و برگه‌های کلاس</h2>\n<p>هر چیزی که در جلسه استفاده کردیم اینجاست. روی «پیش‌نمایش» بزنید تا متن فایل را همین‌جا بخوانید، یا دانلودش کنید.</p>\n<h3>یادداشت و جزوه</h3>\n<p><strong>یادداشت کامل جلسه</strong> — همان متنی که در این صفحه خواندید، در یک فایل مارک‌داون برای مرور و جست‌وجو.</p>\n<figure data-file=\"file\" data-kind=\"file\"><a href=\"/course/session-1/session-one.md\" download=\"session-one.md\" rel=\"noopener noreferrer\">session-one.md</a></figure>\n<p><strong>جزوهٔ یک‌صفحه‌ای</strong> — نصب، ساختارهای امروز، خواندن traceback، فرمول هرم و واژه‌نامه؛ برای چسباندن کنار مانیتور.</p>\n<figure data-file=\"file\" data-kind=\"file\"><a href=\"/course/session-1/handout.md\" download=\"handout.md\" rel=\"noopener noreferrer\">handout.md</a></figure>\n<p><strong>برگهٔ آزمایشگاه هرم</strong> — پنج سطح تمرین، جدول راهنمای سطح ۴ و معیار «تمام شد».</p>\n<figure data-file=\"file\" data-kind=\"file\"><a href=\"/course/session-1/pyramids-lab.md\" download=\"pyramids-lab.md\" rel=\"noopener noreferrer\">pyramids-lab.md</a></figure>\n<h3>کدهای کلاس</h3>\n<p>هر فایل یک بخش از جلسه است و با <code># ====</code> به چند تکه تقسیم شده. جمله‌های آخر هر فایل، تمرین‌هایی است که سر کلاس دادیم.</p>\n<figure data-file=\"file\" data-kind=\"file\"><a href=\"/course/session-1/00_hello.py\" download=\"00_hello.py\" rel=\"noopener noreferrer\">00_hello.py</a></figure>\n<p>شروع: اولین فایل، اولین <code>print</code>، اولین خطا.</p>\n<figure data-file=\"file\" data-kind=\"file\"><a href=\"/course/session-1/01_variables_and_types.py\" download=\"01_variables_and_types.py\" rel=\"noopener noreferrer\">01_variables_and_types.py</a></figure>\n<p>متغیر، نام‌گذاری و چهار نوع مقدار امروز: <code>str</code>، <code>int</code>، <code>float</code>، <code>bool</code>.</p>\n<figure data-file=\"file\" data-kind=\"file\"><a href=\"/course/session-1/02_input_and_fstrings.py\" download=\"02_input_and_fstrings.py\" rel=\"noopener noreferrer\">02_input_and_fstrings.py</a></figure>\n<p><code>input</code> و <code>f-string</code>: گرفتن ورودی و چسباندن مقدار داخل متن.</p>\n<figure data-file=\"file\" data-kind=\"file\"><a href=\"/course/session-1/03_lists.py\" download=\"03_lists.py\" rel=\"noopener noreferrer\">03_lists.py</a></figure>\n<p>لیست: افزودن، حذف، ایندکس، برش و چند متد پرکاربرد.</p>\n<figure data-file=\"file\" data-kind=\"file\"><a href=\"/course/session-1/04_dicts.py\" download=\"04_dicts.py\" rel=\"noopener noreferrer\">04_dicts.py</a></figure>\n<p>دیکشنری: کلید و مقدار، دسترسی امن با <code>get</code>، پیمایش.</p>\n<figure data-file=\"file\" data-kind=\"file\"><a href=\"/course/session-1/05_conditions.py\" download=\"05_conditions.py\" rel=\"noopener noreferrer\">05_conditions.py</a></figure>\n<p>شرط‌ها: مقایسه‌ها، <code>if/else</code>، زنجیرهٔ <code>elif</code> و دو خطای رایج.</p>\n<figure data-file=\"file\" data-kind=\"file\"><a href=\"/course/session-1/06_loops.py\" download=\"06_loops.py\" rel=\"noopener noreferrer\">06_loops.py</a></figure>\n<p>حلقه: پیمایش لیست، <code>range</code>، جمع‌کننده، شمارنده، <code>break</code> و حلقهٔ تو در تو.</p>\n<figure data-file=\"file\" data-kind=\"file\"><a href=\"/course/session-1/07_functions_and_imports.py\" download=\"07_functions_and_imports.py\" rel=\"noopener noreferrer\">07_functions_and_imports.py</a></figure>\n<p>تابع و <code>import</code>: تعریف، پارامتر، <code>return</code> و ماژول‌های استاندارد.</p>\n<figure data-file=\"file\" data-kind=\"file\"><a href=\"/course/session-1/08_tracebacks.py\" download=\"08_tracebacks.py\" rel=\"noopener noreferrer\">08_tracebacks.py</a></figure>\n<p>خواندن خطا: هفت خطای پرتکرار، با کدی که هر کدام را عمداً می‌سازد.</p>\n<figure data-file=\"file\" data-kind=\"file\"><a href=\"/course/session-1/pyramid_starter.py\" download=\"pyramid_starter.py\" rel=\"noopener noreferrer\">pyramid_starter.py</a></figure>\n<p>شروع آزمایشگاه: سطح ۱ تا ۳ حل شده، جای فرمول‌های سطح ۴ با <code>TODO</code> خالی است.</p>\n<h2>پایان جلسه و قدم بعدی</h2>\n<p>کلاس با یک تیزر کوتاه از Kilo Code و بعد جمع‌بندی تمام شد: از «کامپیوتر چطور کار می‌کند» تا هرمی که خودمان ساختیم. مهم‌ترین چیزی که در این جلسه تمرین کردیم، خودِ پایتون نبود؛ عادت «حدس بزن، اجرا کن، بخوان، اصلاح کن» بود.</p>\n<p>اگر <code>if</code> و <code>for</code> برایتان هنوز لق است، نوشتهٔ بعدی همین‌جا برای شماست: <a href=\"/blog/python-if-and-for-beginners\" rel=\"noopener noreferrer\">if و for در پایتون، برای کسی که تازه شروع کرده</a>. آنجا بدون عجله و با مثال‌های کوتاه، تصمیم‌گرفتن و تکرار را از صفر مرور کرده‌ایم.</p>",
  },
  {
    slug: "python-if-and-for-beginners",
    title: "if و for در پایتون، برای کسی که تازه شروع کرده",
    excerpt: "اگر فقط متغیر و print بلد هستید، همین‌جا با مثال‌های ساده یاد می‌گیرید چطور با if تصمیم بگیرید و با for کارهای تکراری را به کامپیوتر بسپارید.",
    author: "استودیو کدولوژی",
    tags: ["پایتون", "آموزش برنامه‌نویسی", "مبتدی"],
    coverUrl: "/images/blog/cover-python-if-for.svg",
    publishedAt: "2026-11-07T10:00:00+03:30",
    contentHtml: "<p>این نوشته برای کسی است که تازه پایتون را باز کرده: متغیر می‌سازد، <code>print</code> می‌زند و همین. اگر تا اینجا آمده‌اید، دو ابزار بعدی را می‌توانید همین‌جا یاد بگیرید: <code>if</code> که به برنامه اجازهٔ تصمیم‌گرفتن می‌دهد و <code>for</code> که کارهای تکراری را به کامپیوتر می‌سپارد.</p>\n<p>هیچ پیش‌نیازی جز همین دو چیز نیست و هر مثال را می‌توانید خط به خط در ترمینال یا فایل امتحان کنید. عادت خوبی که از همین اول بسازید: قبل از اجرا، حدس بزنید چه چیزی چاپ می‌شود؛ بعد اجرا کنید.</p>\n<h2>تصمیم گرفتن با if</h2>\n<p>تابه‌حال برنامه‌های ما یک مسیر داشتند: از بالا به پایین. اما خیلی وقت‌ها برنامه باید بسته به موقعیت تصمیم بگیرد: نمره کافی بود یا نه، کاربر بزرگسال بود یا نه، عدد منفی بود یا مثبت. برای همین <code>if</code> هست.</p>\n<pre data-language=\"python\"><code>score = 14\n\nif score &gt;= 10:\n    print(\"قبول\")</code></pre>\n<p>این کد را بخوانید: «اگر <code>score</code> بزرگ‌تر یا مساوی ۱۰ بود، این خط را چاپ کن.» دو چیز در ظاهرش مهم است:</p>\n<ul>\n<li>آخر خط <code>if</code> یک <strong>دونقطه</strong> (<code>:</code>) می‌آید. بدون آن، پایتون <code>SyntaxError</code> می‌دهد.</li>\n<li>خط بعدی <strong>تو رفته</strong> است؛ یعنی با چند فاصله (معمولاً ۴) جلوتر نوشته شده. پایتون از همین تو رفتگی می‌فهمد کدام خط «داخل» شرط است و کدام خط بیرون آن.</li>\n</ul>\n<p>اگر شرط درست نباشد چه؟ هیچ اتفاقی نمی‌افتد و برنامه به خط بعد می‌رود. برنامه متوقف نمی‌شود. برای همین وقتی شرط برقرار نیست معمولاً می‌خواهیم کار دیگری بکنیم؛ آن کار مال <code>else</code> است.</p>\n<pre data-language=\"python\"><code>score = 7\n\nif score &gt;= 10:\n    print(\"قبول\")\nelse:\n    print(\"نیاز به تلاش بیشتر\")</code></pre>\n<p><code>else</code> هیچ شرطی نمی‌گیرد؛ فقط «وگرنه». هم‌تراز <code>if</code> نوشته می‌شود، دونقطه دارد و بدنهٔ خودش را با تو رفتگی نگه می‌دارد.</p>\n<h3>عملگرهای مقایسه</h3>\n<p>داخل شرط، همیشه یک مقایسه داریم که نتیجه‌اش یا <code>True</code> است یا <code>False</code>. شش عملگر کافی است:</p>\n<table><thead><tr><th>عملگر</th><th>یعنی</th><th>مثال</th><th>نتیجه</th></tr></thead><tbody><tr><td><code>==</code></td><td>مساوی است</td><td><code>3 == 3</code></td><td><code>True</code></td></tr><tr><td><code>!=</code></td><td>مساوی نیست</td><td><code>3 != 4</code></td><td><code>True</code></td></tr><tr><td><code>&gt;</code></td><td>بزرگ‌تر از</td><td><code>5 &gt; 9</code></td><td><code>False</code></td></tr><tr><td><code>&lt;</code></td><td>کوچک‌تر از</td><td><code>5 &lt; 9</code></td><td><code>True</code></td></tr><tr><td><code>&gt;=</code></td><td>بزرگ‌تر یا مساوی</td><td><code>10 &gt;= 10</code></td><td><code>True</code></td></tr><tr><td><code>&lt;=</code></td><td>کوچک‌تر یا مساوی</td><td><code>10 &lt;= 9</code></td><td><code>False</code></td></tr></tbody></table>\n<div data-callout=\"warning\" data-callout-title=\"= با == فرق دارد\"><p data-callout-title>= با == فرق دارد</p><div data-callout-body><p>یک <code>=</code> مقدار می‌دهد (<code>score = 14</code>) و دو <code>==</code> مقایسه می‌کند (<code>score == 14</code>). اگر داخل <code>if</code> اشتباهی <code>=</code> بنویسید، پایتون با <code>SyntaxError</code> جلوی شما را می‌گیرد — که خوب است، ولی بهتر است از اول درست تایپ کنید.</p></div></div>\n<h3>چند شرط پشت سر هم: elif</h3>\n<p>وقتی بیشتر از دو حالت داریم، <code>if/else</code> کافی نیست. <code>elif</code> یعنی «وگرنه اگر»:</p>\n<pre data-language=\"python\"><code>score = 17\n\nif score &gt;= 18:\n    print(\"عالی\")\nelif score &gt;= 14:\n    print(\"خوب\")\nelif score &gt;= 10:\n    print(\"قبول\")\nelse:\n    print(\"نیاز به تلاش بیشتر\")</code></pre>\n<p><strong>ترتیب مهم است.</strong> پایتون از بالا می‌خواند و اولین شرطی که درست باشد را اجرا می‌کند، بعد از کل زنجیره بیرون می‌رود و بقیه را حتی نگاه نمی‌کند. برای نمرهٔ ۱۷، شرط دوم (۱۴ به بالا) درست است، پس «خوب» چاپ می‌شود و بقیه نادیده می‌ماند.</p>\n<p>حالا همین زنجیره را با ترتیب اشتباه تصور کنید: اگر <code>score &gt;= 10</code> را اول می‌نوشتیم، حتی نمرهٔ ۱۹ هم «قبول» می‌شد. پس شرط‌های سخت‌تر و محدودتر را بالاتر بنویسید.</p>\n<h3>ترکیب شرط‌ها: and، or، not</h3>\n<p>گاهی یک تصمیم به دو چیز بستگی دارد. <code>and</code> می‌گوید هر دو باید درست باشند، <code>or</code> می‌گوید یکی کافی است و <code>not</code> نتیجه را برعکس می‌کند:</p>\n<pre data-language=\"python\"><code>age = 20\nhas_card = True\n\nif age &gt;= 18 and has_card:\n    print(\"می‌توانی وارد شوی\")\n\nif age &lt; 12 or age &gt; 65:\n    print(\"تخفیف داری\")\n\nif not has_card:\n    print(\"اول کارت بگیر\")</code></pre>\n<p>نکتهٔ کوچک: <code>True</code> و <code>False</code> در پایتون با حرف بزرگ شروع می‌شوند. <code>true</code> با حرف کوچک یک نام ناشناخته است و <code>NameError</code> می‌دهد.</p>\n<h3>ورودی همیشه متن است</h3>\n<p>یک تله که تقریباً همهٔ تازه‌کارها در آن می‌افتند: <code>input()</code> همیشه <strong>متن</strong> برمی‌گرداند، حتی وقتی کاربر عدد تایپ کرده باشد. پس این کد خطا می‌دهد:</p>\n<pre data-language=\"python\"><code>age = input(\"سنت؟ \")   # \"20\" است، نه 20\nif age &gt;= 18:          # TypeError\n    print(\"بزرگسال\")</code></pre>\n<p>راه‌حل، تبدیل صریح است:</p>\n<pre data-language=\"python\"><code>age = int(input(\"سنت؟ \"))\n\nif age &gt;= 18:\n    print(\"بزرگسال\")</code></pre>\n<p>و اگر کاربر چیزی تایپ کند که عدد نیست، <code>int()</code> هم خطا می‌دهد؛ فعلاً همین کافی است که بدانید تبدیل لازم است.</p>\n<h3>خطاهای رایج</h3>\n<ol>\n<li>فراموش کردن دونقطهٔ آخر <code>if</code>، <code>elif</code> یا <code>else</code>.</li>\n<li>تو رفتگی نامنظم: خط‌های یک بلوک باید دقیقاً یک اندازه جلو باشند. اگر یک خط ۴ فاصله و خط بعد ۲ فاصله داشته باشد، <code>IndentationError</code> می‌گیرید.</li>\n<li>نوشتن <code>=</code> به‌جای <code>==</code> داخل شرط.</li>\n<li>مقایسهٔ مستقیم <code>input()</code> با عدد، بدون <code>int()</code>.</li>\n<li>تایپ اعداد با صفحه‌کلید فارسی: <code>۱۸</code> برای پایتون عدد نیست و <code>SyntaxError</code> می‌دهد.</li>\n</ol>\n<h3>تمرین</h3>\n<ol>\n<li>برنامه‌ای بنویسید که سن را بگیرد و بگوید «بزرگسال» یا «کودک» (مرز: ۱۸).</li>\n<li>برنامه‌ای بنویسید که سه نمره بگیرد و معدلشان را چاپ کند، بعد بگوید قبول است یا نه (مرز: ۱۰).</li>\n<li>با <code>and</code> شرطی بنویسید که فقط وقتی هم سن بالای ۱۸ است و هم کارت دارند، اجازهٔ ورود بدهد.</li>\n</ol>\n<h2>تکرار با for</h2>\n<p>فرض کنید می‌خواهید پنج بار یک جمله چاپ کنید. راه اول این است:</p>\n<pre data-language=\"python\"><code>print(\"سلام\")\nprint(\"سلام\")\nprint(\"سلام\")\nprint(\"سلام\")\nprint(\"سلام\")</code></pre>\n<p>کار می‌کند، ولی اگر ۵۰۰ بار لازم بود؟ اینجاست که حلقه وارد می‌شود. با <code>for</code> همان کار این‌طور نوشته می‌شود:</p>\n<pre data-language=\"python\"><code>for i in range(5):\n    print(\"سلام\")</code></pre>\n<p>ساختارش سه تکه دارد: کلمهٔ <code>for</code>، یک نام موقت (<code>i</code>) که هر دور مقدار می‌گیرد، و <code>in range(5)</code> که می‌گوید «این کار را برای این مقادیر تکرار کن». مثل <code>if</code>، دونقطه و تو رفتگی هم لازم است.</p>\n<h3>range دقیقاً چه می‌کند؟</h3>\n<p><code>range(5)</code> پنج عدد می‌دهد: <code>0</code>، <code>1</code>، <code>2</code>، <code>3</code>، <code>4</code>. یعنی از صفر شروع می‌کند و عدد آخر (<code>5</code>) را حساب نمی‌کند. دو شکل دیگرش هم پرکاربرد است:</p>\n<table><thead><tr><th>نوشتار</th><th>عددها</th><th>توضیح</th></tr></thead><tbody><tr><td><code>range(5)</code></td><td>0, 1, 2, 3, 4</td><td>از صفر تا قبل از ۵</td></tr><tr><td><code>range(1, 6)</code></td><td>1, 2, 3, 4, 5</td><td>از ۱ تا قبل از ۶</td></tr><tr><td><code>range(2, 11, 2)</code></td><td>2, 4, 6, 8, 10</td><td>با گام ۲، از ۲ تا قبل از ۱۱</td></tr><tr><td><code>range(5, 0, -1)</code></td><td>5, 4, 3, 2, 1</td><td>شمارش معکوس</td></tr></tbody></table>\n<p>وقتی <code>i</code> را چاپ کنید، همه چیز روشن می‌شود:</p>\n<pre data-language=\"python\"><code>for i in range(1, 6):\n    print(i)</code></pre>\n<p>خروجی: <code>1</code>، <code>2</code>، <code>3</code>، <code>4</code>، <code>5</code> — هر کدام در یک خط. حالا می‌توانید <code>i</code> را جای دیگری هم استفاده کنید:</p>\n<pre data-language=\"python\"><code>for i in range(1, 6):\n    print(i, \"*\" * i)</code></pre>\n<p>این همان ایده‌ای است که در آزمایشگاه هرم استفاده کردیم: حلقه می‌شمارد و متن را در آن عدد ضرب می‌کنیم تا شکل ساخته شود.</p>\n<h3>روی یک لیست بچرخید</h3>\n<p>حلقه فقط برای عدد نیست؛ می‌تواند اعضای یک لیست را یکی‌یکی بردارد:</p>\n<pre data-language=\"python\"><code>cities = [\"Tehran\", \"Ahvaz\", \"Tabriz\"]\n\nfor city in cities:\n    print(\"شهر:\", city)</code></pre>\n<p>این‌جا <code>city</code> هر دور یکی از اعضای لیست می‌شود؛ لازم نیست چیزی بشماریم. همین شکل را با دیکشنری هم داریم:</p>\n<pre data-language=\"python\"><code>pm25 = {\"Tehran\": 48, \"Ahvaz\": 72}\n\nfor city, value in pm25.items():\n    print(city, value)</code></pre>\n<h3>الگوی جمع‌زدن</h3>\n<p>پرکاربردترین الگوی حلقه: یک متغیر جمع بیرون حلقه می‌سازیم و هر دور چیزی به آن اضافه می‌کنیم.</p>\n<pre data-language=\"python\"><code>numbers = [4, 7, 1, 9]\ntotal = 0\n\nfor n in numbers:\n    total = total + n\n\nprint(total)</code></pre>\n<p>چرا <code>total = 0</code> بیرون حلقه است؟ اگر داخل حلقه بنویسید، هر دور از صفر شروع می‌شود و آخرش فقط عدد آخر را دارید — یکی از رایج‌ترین اشتباه‌ها.</p>\n<p>شمارش هم همین شکل را دارد، فقط با <code>+ 1</code>: یک <code>count = 0</code> بیرون و <code>count = count + 1</code> داخل، برای شمردن این‌که چند عضو شرطی را دارند.</p>\n<h3>حلقه داخل حلقه</h3>\n<p>حلقه‌ها می‌توانند تو در تو باشند. جدول ضرب کوچک، بهترین مثال است:</p>\n<pre data-language=\"python\"><code>for i in range(1, 4):\n    for j in range(1, 4):\n        print(i * j, end=\" \")\n    print()</code></pre>\n<p>حلقهٔ بیرونی سه دور می‌زند؛ در هر دور، حلقهٔ داخلی کامل اجرا می‌شود. <code>end=\" \"</code> می‌گوید بعد از هر چاپ به خط جدید نرو و فقط یک فاصله بگذار، و <code>print()</code> خالی در آخر، خط را می‌شکند. نتیجه یک جدول ۳×۳ می‌شود.</p>\n<h3>break و continue</h3>\n<p>دو دستور کوچک که کنترل حلقه را در دست شما می‌گذارند: <code>break</code> حلقه را کامل قطع می‌کند و <code>continue</code> فقط این دور را رد می‌کند و می‌رود دور بعد.</p>\n<pre data-language=\"python\"><code>for n in numbers:\n    if n == 9:\n        break      # به محض دیدن ۹، حلقه تمام\n    print(n)</code></pre>\n<p>لازم نیست از همین اول از این دو استفاده کنید؛ فقط بدانید وجود دارند.</p>\n<h3>خطاهای رایج</h3>\n<ol>\n<li>فراموش کردن دونقطه یا تو رفتگی — دقیقاً مثل <code>if</code>.</li>\n<li>چاپ کردن نتیجه بیرون حلقه، وقتی انتظار داشتید هر دور چاپ شود (یا برعکس).</li>\n<li>ساختن متغیر جمع داخل حلقه به‌جای بیرون آن.</li>\n<li>انتظار این‌که <code>range(1, 5)</code> تا ۵ بشمارد؛ عدد آخر حساب نمی‌شود.</li>\n<li>جا انداختن <code>int()</code> وقتی با <code>input()</code> عدد می‌گیرید.</li>\n</ol>\n<h3>تمرین</h3>\n<ol>\n<li>اعداد ۱ تا ۱۰ را با <code>for</code> چاپ کنید.</li>\n<li>جمع اعداد ۱ تا ۱۰۰ را حساب کنید و چاپ کنید.</li>\n<li>لیستی از اسم شهرها بسازید و فقط شهرهایی را چاپ کنید که بیش از ۵ حرف دارند (<code>len()</code>).</li>\n<li>جدول ضرب ۵×۵ را با دو حلقه چاپ کنید.</li>\n<li>همان هرم آزمایشگاه را با <code>for</code> بسازید: در هر خط <code>n - i</code> فاصله و <code>2 * i - 1</code> ستاره.</li>\n</ol>\n<h2>جمع‌بندی</h2>\n<table><thead><tr><th>ابزار</th><th>برای چه</th><th>کلیدش</th></tr></thead><tbody><tr><td><code>if</code></td><td>انتخاب بین راه‌ها</td><td>دونقطه + تو رفتگی + شرط مقایسه‌ای</td></tr><tr><td><code>elif</code> / <code>else</code></td><td>حالت‌های دیگر</td><td>ترتیب شرط‌ها از خاص به عام</td></tr><tr><td><code>and</code> / <code>or</code> / <code>not</code></td><td>ترکیب شرط‌ها</td><td>هر دو / یکی / برعکس</td></tr><tr><td><code>for</code></td><td>تکرار</td><td><code>range</code> یا یک لیست</td></tr><tr><td>حلقهٔ تو در تو</td><td>جدول و شکل</td><td>حلقهٔ داخلی در هر دور کامل اجرا می‌شود</td></tr></tbody></table>\n<p>اگر این‌ها جا افتاد، قدم بعدی تابع است: بسته‌بندی کاری که چند بار انجامش می‌دهید، تا با یک خط صدایش بزنید. در یادداشت جلسهٔ کارگاه، هم <code>if</code> و <code>for</code> با مثال بیشتری آمده و هم آزمایشگاه هرم قدم‌به‌قدم توضیح داده شده: <a href=\"/blog/python-workshop-session-1\" rel=\"noopener noreferrer\">کارگاه پایتون، جلسهٔ ۱: از print تا هرم</a>.</p>",
  },
  {
    slug: "python-workshop-session-3",
    title: "کارگاه پایتون، جلسهٔ ۳: محیط مجازی، دادهٔ واقعی و اولین شکل مقاله",
    excerpt: "محیط مجازی، نصب pandas و matplotlib، پاک‌سازی یک دادهٔ شبیه‌سازی‌شده، اولین نمودارها و یک شکل چهارپنلی آمادهٔ انتشار — همراه با اولین کامیت پروژه در VS Code.",
    author: "استودیو کدولوژی",
    tags: ["پایتون", "کارگاه", "علم داده"],
    coverUrl: "/images/blog/cover-python-session-3.svg",
    publishedAt: "2026-11-20T11:00:00+03:30",
    contentHtml: `<p>جلسهٔ سوم کارگاه پایتون، جلسهٔ «از تمرین به دادهٔ واقعی» است. تا حالا با عدد، لیست و تابع کار کردیم؛ امروز یک فایل داده می‌گیریم، آن را با pandas می‌خوانیم، تمیز می‌کنیم، چند نمودار می‌کشیم و در آخر یک شکل چهارپنلی می‌سازیم که بشود در مقاله گذاشت. همهٔ این‌ها را هم با کمک Kilo Code انجام می‌دهیم، نه با حفظ کردن کد.</p>
<div data-embed="aparat" data-src="https://www.aparat.com/embed/ezq534k"></div>
<p><a href="https://www.aparat.com/v/ezq534k" title="تماشای ویدیوی جلسه در آپارات" target="_blank" rel="noopener noreferrer">تماشای ویدیو در آپارات</a> — اگر پخش‌کنندهٔ بالا باز نشد.</p>
<div data-callout="warning" data-callout-title="دادهٔ این جلسه شبیه‌سازی‌شده است"><p data-callout-title>دادهٔ این جلسه شبیه‌سازی‌شده است</p><div data-callout-body><p>فایل <code>pm25_raw.csv</code> برای تمرین ساخته شده است: میانگین ماهانهٔ PM2.5، PM10 و NO2 برای ۸ شهر ایران در ۱۲ ماه، به‌همراه دما، پذیرش تنفسی به ازای هر ۱۰۰ هزار نفر و خطای استاندارد. الگوهای فصلی‌اش واقعی‌نما هستند، ولی <strong>هیچ عددی از آن واقعی نیست</strong>.</p><p>هیچ عددی از این فایل را در گزارش، مقاله یا تکلیف درسی نقل نکنید. هدف این جلسه، تمرین مهارت است، نه تولید یافته. در جلسهٔ ۴ با دادهٔ واقعی هوای تهران کار می‌کنیم.</p></div></div>
<p>اگر جلسهٔ دوم را ندیده‌اید، فقط یک چیز لازم دارید: یک محیط مجازی با pandas و matplotlib. بخش ۱ همین صفحه دقیقاً همان را می‌سازد؛ اگر از قبل بلدید، سریع رد شوید.</p>
<h2>۱. خروجی این جلسه چه شکلی است؟</h2>
<p>آخر جلسه باید سه چیز روی دیسک داشته باشید. این‌ها همان چیزی است که در تکلیف هم تحویل می‌دهید:</p>
<table><thead><tr><th>فایل</th><th>چه چیزی نشان می‌دهد</th></tr></thead><tbody><tr><td><code>pm25_clean.csv</code></td><td>دادهٔ تمیز، بدون ردیف تکراری، بدون مقدار منفی و بدون واحد اشتباه</td></tr><tr><td><code>fig_city_means.png</code></td><td>مقایسهٔ میانگین PM2.5 بین شهرها</td></tr><tr><td><code>fig_pm25_panel.png</code></td><td>شکل چهارپنلی آمادهٔ گزارش: رابطه، توزیع، فصل‌ها و باقی‌مانده‌ها</td></tr></tbody></table>
<p>قاعدهٔ طلایی این جلسه: <strong>به دادهٔ خام دست نمی‌زنیم</strong>. همیشه فایل اصلی را فقط می‌خوانیم و هر تغییر را در یک فایل تازه ذخیره می‌کنیم. اگر یک روز خرابکاری کردیم، فایل خام سالم می‌ماند.</p>
<hr />
<h2>۲. محیط مجازی: چرا و چگونه</h2>
<h4>۲.۱ چرا venv لازم است؟</h4>
<p>پایتون سیستم شما کتابخانه‌های خودش را دارد. اگر برای هر پروژه دائم پکیج نصب کنید، دو پروژه که نسخهٔ متفاوتی از یک کتابخانه می‌خواهند به هم آسیب می‌زنند. محیط مجازی یک پوشهٔ جداگانه است که پایتون و پکیج‌های همان پروژه را نگه می‌دارد.</p>
<pre data-language="text"><code>workshop/
├── .venv/            ← پایتون و پکیج‌های همین پروژه
├── data/
│   └── pm25_raw.csv
├── requirements.txt
└── scripts/</code></pre>
<h3>۲.۲ ساختن و فعال‌کردن</h3>
<p>در ترمینال، داخل پوشهٔ پروژه:</p>
<pre data-language="bash"><code>python -m venv .venv

# ویندوز
.venv\\Scripts\\activate

# macOS و لینوکس
source .venv/bin/activate</code></pre>
<p>اگر درست کار کند، ابتدای خط فرمان <code>(.venv)</code> ظاهر می‌شود. اگر ظاهر نشد، فعال‌سازی انجام نشده است؛ هر چه نصب کنید بیرون از محیط نصب می‌شود.</p>
<h3>۲.۳ نصب کتابخانه‌ها</h3>
<pre data-language="bash"><code>python -m pip install --upgrade pip
python -m pip install pandas matplotlib
python -m pip freeze &gt; requirements.txt</code></pre>
<p>همیشه با <code>python -m pip</code> نصب کنید، نه فقط <code>pip</code>. این‌طور مطمئن می‌شوید پکیج داخل همان پایتونی می‌رود که فایل‌ها را اجرا می‌کند.</p>
<h4>۲.۴ VS Code و پایتون درست</h4>
<p>در VS Code با <code>Ctrl+Shift+P</code> دستور <code>Python: Select Interpreter</code> را باز کنید و پایتون داخل <code>.venv</code> را انتخاب کنید. سپس یک فایل کوچک بسازید و اجرا کنید:</p>
<pre data-language="python"><code>import sys
import pandas as pd
import matplotlib

print(sys.executable)
print(pd.__version__)
print(matplotlib.__version__)</code></pre>
<p>خروجی باید مسیر <code>.venv</code> را نشان بدهد. اگر مسیر دیگری نشان داد، مفسر را دوباره انتخاب کنید.</p>
<h4>۲.۵ خطاهای رایج</h4>
<table><thead><tr><th>نشانه</th><th>علت</th><th>درستش</th></tr></thead><tbody><tr><td><code>ModuleNotFoundError: No module named 'pandas'</code></td><td>بیرون از venv نصب کرده‌اید یا مفسر اشتباه است</td><td>فعال‌سازی دوباره و <code>python -m pip install pandas</code></td></tr><tr><td><code>'python' is not recognized</code></td><td>پایتون در PATH نیست</td><td>نصب دوباره با گزینهٔ Add to PATH، یا استفاده از <code>py</code> در ویندوز</td></tr><tr><td><code>Activate.ps1 cannot be loaded</code></td><td>سیاست اجرای اسکریپت در PowerShell</td><td><code>Set-ExecutionPolicy -Scope CurrentUser RemoteSigned</code></td></tr><tr><td>نصب خیلی کند است</td><td>شبکه یا نسخهٔ قدیمی pip</td><td>اول <code>--upgrade pip</code>، بعد نصب دوباره</td></tr></tbody></table>
<hr />
<h2>۳. Kilo Code: ایجنت را هدایت کنیم، نه اینکه جای ما کد بزند</h2>
<p>Kilo Code یک افزونهٔ VS Code است که فایل‌های پروژه را می‌خواند، کد پیشنهاد می‌دهد و با اجازهٔ شما فایل می‌سازد یا تغییر می‌دهد. سه نکته را از همین اول جدی بگیرید:</p>
<ul>
<li>ایجنت <strong>متفکر</strong> است، نه <strong>معصوم</strong>. می‌تواند اشتباه کند، فایل اشتباه را عوض کند یا کد را پیچیده‌تر از نیاز بنویسد.</li>
<li>هر تغییری را به‌صورت <strong>Diff</strong> (تفاوت سبز و قرمز) نشان می‌دهد. قبل از تأیید، Diff را بخوانید.</li>
<li>اگر کد را نفهمیدید، تأیید نکنید. «بعداً می‌فهمم» معمولاً یعنی «بعداً گیر می‌کنم».</li>
</ul>
<h3>۳.۱ پرامپت چهاربخشی</h3>
<p>پرامپت خوب شبیه صورت‌جلسه است، نه شبیه خواهش. چهار بخش داشته باشید:</p>
<table><thead><tr><th>بخش</th><th>چه چیزی بنویسیم</th></tr></thead><tbody><tr><td>Context</td><td>کجای پروژه هستیم، چه فایلی داریم، چه چیزی قبلاً ساخته شده</td></tr><tr><td>Goal</td><td>دقیقاً چه می‌خواهیم؛ با فعل روشن</td></tr><tr><td>Constraints</td><td>چه چیزی را عوض نکن، چه کتابخانه‌ای اضافه نکن، چه قالبی را رعایت کن</td></tr><tr><td>Expected</td><td>خروجی چه شکلی است؛ فایل، چاپ، جدول یا نمودار</td></tr></tbody></table>
<p>نمونهٔ یک پرامپت کامل:</p>
<pre data-language="text"><code>Context: پروژهٔ پایتون در پوشهٔ workshop است و فایل data/pm25_raw.csv را داریم.
Goal: اسکریپتی به اسم explore.py بساز که فایل را با pandas بخواند و
      تعداد ردیف، نام ستون‌ها، تعداد مقادیر گمشده و تعداد ردیف‌های تکراری را چاپ کند.
Constraints: دادهٔ خام را تغییر نده؛ کتابخانهٔ جدید نصب نکن؛ فقط pandas.
Expected: اسکریپت با python explore.py اجرا شود و خروجی‌اش در ترمینال خوانا باشد.</code></pre>
<h4>۳.۲ سه قانون داوری</h4>
<ol>
<li><strong>Diff‌ای را که نمی‌فهمی تأیید نکن.</strong> اگر خطی اضافه شده که دلیلش را نمی‌دانی، بپرس.</li>
<li><strong>قبل از باور کردن، اجرا کن.</strong> کدِ اجرانشده یعنی کدِ نامعلوم.</li>
<li><strong>یک عدد را دستی چک کن.</strong> مثلاً میانگین یک ستون را خودتان با ماشین‌حساب حساب کنید و با خروجی مقایسه کنید.</li>
</ol>
<p>و یک هشدار امنیتی: هیچ‌وقت توکن، رمز، کلید API یا فایل <code>.env</code> را داخل پرامپت نگذارید. ایجنت به آنچه در چت می‌بینید دسترسی دارد.</p>
<hr />
<h2>۴. نگاه اول به دادهٔ خام</h2>
<p>اولین کار، قبل از هر پاک‌سازی، این است که بفهمیم داده چه شکلی دارد. فایل را بخوانید و چهار سؤال بپرسید:</p>
<pre data-language="python"><code>import pandas as pd

df = pd.read_csv("data/pm25_raw.csv")

print(df.shape)
print(df.head())
print(df.info())
print(df.isna().sum())
print(df.duplicated().sum())</code></pre>
<p>در <code>info()</code> یک چیز عجیب می‌بینید: ستون <code>pm10</code> از نوع <code>object</code> است، نه عدد. دلیلش این است که در بعضی سلول‌ها به‌جای عدد، <code>ND</code> نوشته شده؛ یعنی «اندازه‌گیری نشده». pandas این ستون را متن می‌بیند.</p>
<pre data-language="python"><code>print(df["city"].value_counts())
print(df[df["pm10"] == "ND"].head())</code></pre>
<p><code>value_counts</code> جای خوبی برای دیدن مشکل بعدی است: تعداد شهرها ۱۱ تاست، در حالی که باید ۸ باشد. یعنی یک شهر با دو املا و یک فاصلهٔ اضافه آمده است. این همان «کیفیت داده» است که در نمودار و میانگین اثر می‌گذارد.</p>
<h4>چک‌پوینت</h4>
<table><thead><tr><th>پرسش</th><th>پاسخ درست</th></tr></thead><tbody><tr><td>چند ردیف و چند ستون؟</td><td>۹۸ ردیف و ۸ ستون</td></tr><tr><td>نوع <code>pm10</code> چیست؟</td><td><code>object</code>، چون <code>ND</code> دارد</td></tr><tr><td>چند نام شهر یکتا؟</td><td>۱۱ نام، به‌جای ۸</td></tr><tr><td>چند ردیف تکراری؟</td><td>۲ ردیف</td></tr><tr><td>چند مقدار گمشده در <code>pm25</code>؟</td><td>۲ مقدار</td></tr></tbody></table>
<p>اگر جواب‌ها با جدول نمی‌خواند، کد را دوباره اجرا کنید. اینجا هنوز چیزی را عوض نکرده‌ایم.</p>
<hr />
<h2>۵. پاک‌سازی: تصمیم‌های کوچک، اثرهای بزرگ</h2>
<p>پاک‌سازی جادو نیست؛ یک زنجیره تصمیم است. هر تصمیم را باید بتوانید توضیح بدهید. این بخش را قدم‌به‌قدم جلو بروید و بعد از هر قدم تعداد ردیف‌ها را چک کنید.</p>
<h3>۵.۱ حذف ردیف‌های تکراری</h3>
<pre data-language="python"><code>df = df.drop_duplicates()
print(df.shape)   # باید ۹۶ ردیف باشد</code></pre>
<p>۹۶ ردیف یعنی ۸ شهر × ۱۲ ماه. این اولین نشانهٔ خوب است.</p>
<h3>۵.۲ یکسان‌سازی نام شهرها</h3>
<pre data-language="python"><code>df["city"] = df["city"].str.strip().str.title()
df["city"] = df["city"].replace({"Isfhan": "Isfahan"})
print(df["city"].nunique())   # باید ۸ باشد</code></pre>
<p><code>strip</code> فاصلهٔ اضافه را برمی‌دارد، <code>title</code> حروف اول را بزرگ می‌کند و <code>replace</code> املاهای غلط را درست می‌کند. اگر نام جدیدی دیدید، بدون خجالت به همین دیکشنری اضافه کنید.</p>
<h3>۵.۳ تبدیل ستون‌های عددی</h3>
<pre data-language="python"><code>import numpy as np

df["pm10"] = pd.to_numeric(df["pm10"], errors="coerce")
print(df["pm10"].isna().sum())   # ۲ مقدار NaN</code></pre>
<p><code>errors="coerce"</code> می‌گوید هر چیزی که عدد نبود، <code>NaN</code> شود. به‌جای حدس زدن مقدار <code>ND</code>، آن را گمشده علامت می‌زنیم.</p>
<h3>۵.۴ مقدار منفی و گمشده</h3>
<pre data-language="python"><code>df.loc[df["pm25"] &lt; 0, "pm25"] = np.nan
print(df["pm25"].isna().sum())   # ۳ مقدار NaN</code></pre>
<p>غلظت منفی معنا ندارد؛ یعنی خطای سنسور. آن را گمشده می‌کنیم، نه صفر. صفر یعنی «هوای پاک» و این دو یکی نیستند.</p>
<p>حالا باید تصمیم بگیریم با گمشده‌ها چه کنیم. تصمیم درست به ستون بستگی دارد:</p>
<table><thead><tr><th>وضعیت</th><th>تصمیم</th><th>دلیل</th></tr></thead><tbody><tr><td><code>pm25</code> گمشده</td><td>حذف ردیف</td><td>متغیر اصلی تحلیل است؛ پرکردنش نتیجه را می‌سازد</td></tr><tr><td><code>pm10</code> گمشده</td><td>پر کردن با میانهٔ همان شهر</td><td>یک اندازه‌گیری جا افتاده؛ میانهٔ شهر نزدیک‌ترین حدس است</td></tr><tr><td><code>resp_admissions</code> گمشده</td><td>حذف ردیف</td><td>متغیر پاسخ است و ساختنش بی‌دلیل است</td></tr><tr><td>مقدار منفی</td><td>اول <code>NaN</code>، بعد طبق قاعدهٔ ستون</td><td>خطای اندازه‌گیری است، نه دادهٔ واقعی</td></tr></tbody></table>
<pre data-language="python"><code>df = df.dropna(subset=["pm25"])

df["pm10"] = df.groupby("city")["pm10"].transform(
    lambda s: s.fillna(s.median())
)

print(df.shape)   # ۹۳ ردیف</code></pre>
<h3>۵.۵ خطای واحد</h3>
<pre data-language="python"><code>print(df["pm10"].describe())
print(df[df["pm10"] &gt; 1000][["city", "month", "pm10"]])</code></pre>
<p>در خروجی، بیشینه حدود ۱۴۰٬۵۰۰ است؛ در حالی که بقیهٔ شهرها حول ۵۰ تا ۱۵۰ هستند. این تقریباً همیشه یعنی واحد اشتباه: مقدار بر حسب <code>µg/m³</code> نیست، بلکه مثلاً <code>ng/m³</code> است. راه‌حل ساده:</p>
<pre data-language="python"><code>df.loc[df["pm10"] &gt; 1000, "pm10"] = df.loc[df["pm10"] &gt; 1000, "pm10"] / 1000
print(df["pm10"].max())   # حدود ۱۵۲</code></pre>
<p>قبل از تقسیم، دو ردیف را ببینید و مطمئن شوید واقعاً خطای واحد است، نه یک ایستگاه واقعاً آلوده. عدد ۱۴۰٬۵۰۰ برای PM10 در هوای شهر تقریباً غیرممکن است.</p>
<h4>۵.۶ آخرین پاک‌سازی و ذخیره</h4>
<pre data-language="python"><code>df = df.dropna(subset=["resp_admissions"]).reset_index(drop=True)
print(df.shape)   # ۹۲ ردیف
print(df.isna().sum().sum())   # باید ۰ باشد

df.to_csv("data/pm25_clean.csv", index=False)</code></pre>
<p><code>reset_index(drop=True)</code> شمارهٔ ردیف‌ها را از نو می‌چیند؛ بدون آن، ردیف‌های حذف‌شده جای خالی می‌گذارند. <code>index=False</code> هم جلوی نوشتن ستون اضافی <code>Unnamed: 0</code> را می‌گیرد.</p>
<h4>۵.۷ فیلتر کردن، برای وقتی فقط یک زیرمجموعه می‌خواهیم</h4>
<pre data-language="python"><code>tehran_winter = df[(df["city"] == "Tehran") &amp; (df["month"] &lt;= 3)]
print(tehran_winter["pm25"].mean())</code></pre>
<p>دو نکته: شرط‌ها را داخل پرانتز بگذارید و بینشان <code>&amp;</code> بگذارید، نه <code>and</code>. در pandas، <code>and</code> روی کل ستون کار نمی‌کند.</p>
<hr />
<h2>۶. اولین نمودارها</h2>
<p>نمودار فقط تزئین نیست؛ باید به یک سؤال جواب بدهد. قبل از کشیدن هر شکل، از خودتان بپرسید: «خواننده بعد از دیدن این، چه چیزی می‌فهمد که قبلش نمی‌دانست؟»</p>
<h3>۶.۱ مقایسهٔ شهرها</h3>
<pre data-language="python"><code>import matplotlib.pyplot as plt

by_city = df.groupby("city")["pm25"].mean().sort_values()

plt.figure(figsize=(7, 4))
plt.bar(by_city.index, by_city.values)
plt.ylabel("PM2.5 (µg/m³)")
plt.title("میانگین PM2.5 در شهرهای نمونه")
plt.xticks(rotation=45, ha="right")
plt.tight_layout()
plt.savefig("fig_city_means.png", dpi=150)
plt.show()</code></pre>
<p>ترتیب <code>savefig</code> و <code>show</code> مهم است: اگر اول <code>show</code> بزنید، در بعضی محیط‌ها شکل بسته می‌شود و فایل خالی ذخیره می‌شود. همیشه اول ذخیره، بعد نمایش.</p>
<h3>۶.۲ کدام نمودار برای کدام سؤال؟</h3>
<table><thead><tr><th>سؤال</th><th>نمودار</th></tr></thead><tbody><tr><td>توزیع یک متغیر چه شکلی است؟</td><td>هیستوگرام</td></tr><tr><td>تفاوت چند گروه چیست؟</td><td>جعبه‌ای یا ستونی</td></tr><tr><td>رابطهٔ دو متغیر عددی چیست؟</td><td>پراکندگی</td></tr><tr><td>تغییر در زمان چیست؟</td><td>خطی</td></tr></tbody></table>
<pre data-language="python"><code>plt.figure(figsize=(7, 4))
plt.hist(df["pm25"], bins=15)
plt.xlabel("PM2.5 (µg/m³)")
plt.ylabel("تعداد ردیف")
plt.title("توزیع PM2.5")
plt.tight_layout()
plt.savefig("fig_pm25_distribution.png", dpi=150)
plt.show()</code></pre>
<h4>۶.۳ دام بزرگ محور صفر</h4>
<p>اگر دو ستون با اختلاف کم را با <code>plt.ylim(40, 60)</code> بکشید، اختلاف ۳۷ و ۵۷ مثل یک پرتگاه دیده می‌شود. برای نمودار ستونی، محور باید از صفر شروع شود. اگر مجبورید بزرگ‌نمایی کنید، حتماً در عنوان یا زیرنویس بنویسید که محور بریده شده است.</p>
<hr />
<h2>۷. آمار، همبستگی و رگرسیون</h2>
<h4>۷.۱ خلاصهٔ عددی</h4>
<pre data-language="python"><code>cols = ["pm25", "pm10", "no2", "temperature", "resp_admissions"]
print(df[cols].describe().round(1))</code></pre>
<p>ستون <code>month</code> را عمداً کنار گذاشتیم: عدد است، ولی معنای عددی ندارد؛ میانگین ماه ۶٫۵ بی‌معناست. همیشه قبل از <code>describe</code> بپرسید کدام ستون‌ها واقعاً عددی‌اند.</p>
<p>میانگین PM2.5 حدود ۴۶٫۹ و انحراف معیارش حدود ۱۲٫۱ است. میانگین را همیشه با انحراف معیار گزارش کنید؛ «میانگین ۴۷» بدون پراکندگی نصف داستان است.</p>
<h3>۷.۲ همبستگی</h3>
<pre data-language="python"><code>print(df[cols].corr().round(2))</code></pre>
<p>سه عدد مهم در این جدول:</p>
<ul>
<li>PM2.5 و پذیرش تنفسی: حدود <code>0.82</code> — رابطهٔ مثبت قوی.</li>
<li>دما و پذیرش تنفسی: حدود <code>-0.74</code> — رابطهٔ منفی قوی.</li>
<li>PM2.5 و دما: حدود <code>-0.62</code> — هر چه سردتر، آلودگی بیشتر.</li>
</ul>
<p>و سه هشدار که نباید فراموش شوند:</p>
<ol>
<li><strong>همبستگی، علیت نیست.</strong> اینکه دو چیز با هم بالا و پایین می‌روند یعنی «با هم»، نه «یکی دیگری را ساخته».</li>
<li><strong>متغیر مخدوش (confounder) وجود دارد.</strong> زمستان هم هوا سرد است، هم وارونگی دما رخ می‌دهد، هم مردم بیشتر داخل جمع می‌شوند و هم ویروس‌ها بیشتر می‌چرخند.</li>
<li><strong>خطای بوم‌شناختی.</strong> داده در سطح شهر-ماه است، نه فرد. از میانگین شهر نمی‌شود دربارهٔ یک شخص حرف زد.</li>
</ol>
<h3>۷.۳ خط و شیب</h3>
<pre data-language="python"><code>x = df["pm25"].to_numpy()
y = df["resp_admissions"].to_numpy()

slope, intercept = np.polyfit(x, y, 1)
print(slope, intercept)   # حدود 0.64 و 10.6</code></pre>
<p>تفسیر: به ازای هر یک واحد افزایش PM2.5، پذیرش تنفسی حدود ۰٫۶۴ به ازای هر ۱۰۰ هزار نفر بیشتر می‌شود. این «تفسیر مدل» است، نه «اثر اثبات‌شده». جمله را با «در این داده و با این مدل» شروع کنید.</p>
<h3>۷.۴ بازهٔ اطمینان و R²</h3>
<pre data-language="python"><code>y_hat = slope * x + intercept
resid = y - y_hat
n = len(x)

r = np.corrcoef(x, y)[0, 1]
r2 = r ** 2
s_err = np.sqrt((resid ** 2).sum() / (n - 2))
sxx = ((x - x.mean()) ** 2).sum()
se_slope = s_err / np.sqrt(sxx)

print(f"R2 = {r2:.2f}, 95% CI = {slope - 1.96*se_slope:.2f} to {slope + 1.96*se_slope:.2f}")</code></pre>
<p>در این داده، R² حدود ۰٫۶۸ و بازهٔ اطمینان شیب حدود ۰٫۵۵ تا ۰٫۷۳ است. دو جمله را با هم مقایسه کنید:</p>
<ul>
<li>درست: «اگر نمونه‌گیری را تکرار کنیم، حدود ۹۵٪ بازه‌های ساخته‌شده شیب واقعی را در خود دارند.»</li>
<li>غلط: «۹۵٪ احتمال دارد شیب واقعی ۰٫۶۴ باشد.»</li>
</ul>
<p>R² بالا هم تضمین درستی مدل نیست. R² می‌گوید مدل چقدر از تغییرات را توضیح می‌دهد؛ نمی‌گوید متغیرهای مهم را آورده‌اید، نه می‌گوید رابطه علّی است.</p>
<hr />
<h2>۸. شکل چهارپنلی آمادهٔ انتشار</h2>
<p>جدول ۸ شهر × ۱۲ ماه را نمی‌شود در متن مقاله خواند. جایگزینش یک شکل است با چهار پنل که هر کدام یک سؤال را جواب می‌دهد: رابطه، توزیع، فصل و کیفیت برازش.</p>
<h4>۸.۱ تنظیمات مشترک</h4>
<pre data-language="python"><code>plt.rcParams.update({
    "figure.dpi": 110,
    "savefig.dpi": 300,
    "font.size": 8,
    "axes.titlesize": 9,
    "axes.labelsize": 8,
    "axes.spines.top": False,
    "axes.spines.right": False,
})

BLUE, ORANGE, RED, GREY = "#0072B2", "#E69F00", "#D55E00", "#999999"
fig, axes = plt.subplots(2, 2, figsize=(7.0, 5.4))</code></pre>
<p>این چهار رنگ از پالت Okabe-Ito هستند و برای کوررنگی هم قابل تشخیص‌اند. هیچ‌وقت فقط با رنگ پیام ندهید؛ شکل، خط‌چین یا برچسب هم اضافه کنید.</p>
<h3>۸.۲ چهار پنل</h3>
<ol>
<li><strong>پنل الف — رابطه:</strong> پراکندگی PM2.5 و پذیرش تنفسی، خط رگرسیون و نوار اطمینان ۹۵٪. خط عمودی ۳۵ هم به‌عنوان مرجع آموزشی رسم می‌شود.</li>
<li><strong>پنل ب — توزیع:</strong> هیستوگرام PM2.5 با خط میانه و میانگین.</li>
<li><strong>پنل ج — فصل:</strong> جعبه‌ای PM2.5 در چهار فصل، با ترتیب ثابت زمستان، بهار، تابستان، پاییز.</li>
<li><strong>پنل د — باقی‌مانده‌ها:</strong> باقی‌مانده در برابر مقدار برازش‌شده، با خط صفر.</li>
</ol>
<p>برای نوار اطمینان، بازهٔ پیش‌بینی خط را حساب کنید:</p>
<pre data-language="python"><code>xs = np.linspace(x.min(), x.max(), 100)
ys = slope * xs + intercept
se_fit = s_err * np.sqrt(1 / n + (xs - x.mean()) ** 2 / sxx)

ax = axes[0, 0]
ax.fill_between(xs, ys - 1.96 * se_fit, ys + 1.96 * se_fit,
                color=RED, alpha=0.15, linewidth=0)
ax.plot(xs, ys, color=RED, linewidth=1.2)</code></pre>
<h4>۸.۳ ذخیره و زیرنویس</h4>
<pre data-language="python"><code>fig.suptitle("PM2.5 و سلامت تنفسی در شهرهای نمونه", fontsize=10)
fig.tight_layout()
fig.savefig("fig_pm25_panel.png", bbox_inches="tight")
fig.savefig("fig_pm25_panel.pdf", bbox_inches="tight")</code></pre>
<p>زیرنویس خوب چهار چیز دارد: چه چیزی نشان می‌دهد، کجا و چه زمانی، n چند است، و خطوط چه معنایی دارند. مثال:</p>
<blockquote><p>«شکل ۱. رابطهٔ PM2.5 و پذیرش تنفسی در ۸ شهر و ۱۲ ماه (n = ۹۲). خط قرمز برازش خطی و نوار روشن بازهٔ اطمینان ۹۵٪ است. خط نقطه‌چین، آستانهٔ ۳۵ میکروگرم بر مترمکعب برای مقایسهٔ آموزشی است.»</p></blockquote>
<p>چک‌پوینت: فایل را با بزرگ‌نمایی ۱۰۰٪ باز کنید. اگر برچسب محورها یا عددها ناخواناست، شکل آماده نیست.</p>
<hr />
<h2>۹. از نوتبوک به اسکریپت، و یک کامیت</h2>
<p>نوتبوک برای کاوش خوب است، ولی ترتیب اجرای سلول‌ها را ذخیره نمی‌کند. فایلی که «بالا به پایین اجرا شود» ارزش تحویل دارد. قاعدهٔ ساده: <strong>در نوتبوک کاوش کن، در اسکریپت تحویل بده.</strong></p>
<p>در VS Code با <code>Ctrl+Shift+P</code> دستور <code>Jupyter: Export to Python Script</code> را بزنید. بعد سه چیز را مرتب کنید: import‌ها بالای فایل، مسیرها نسبی، و یک کامنت بالای فایل که می‌گوید این اسکریپت چه می‌کند و ورودی و خروجی‌اش چیست.</p>
<p>تست بازتولیدپذیری: پوشهٔ <code>.venv</code> را پاک کنید، از <code>requirements.txt</code> دوباره بسازید و اسکریپت را اجرا کنید. اگر همان نتیجه آمد، کارتان درست است.</p>
<h3>۹.۱ سه مفهوم Git</h3>
<p>Git سه کار می‌کند: تغییر را نشان می‌دهد، آن را <strong>stage</strong> می‌کند و بعد <strong>commit</strong> می‌کند. کامیت یعنی «این نسخه را ثبت کن تا بعداً بتوانم برگردم.»</p>
<p>در VS Code، آیکون Source Control (<code>Ctrl+Shift+G</code>) را باز کنید، <strong>Initialize Repository</strong> را بزنید، فایل‌ها را با <code>+</code> stage کنید، پیام بنویسید و تیک کامیت را بزنید. همان Diff سبز و قرمزی که از ایجنت دیدید، اینجا هم هست.</p>
<p>قبل از اولین کامیت، یک فایل <code>.gitignore</code> بسازید:</p>
<pre data-language="text"><code>.venv/
__pycache__/
.ipynb_checkpoints/</code></pre>
<p>این‌ها را کامیت نکنید: پوشهٔ محیط مجازی می‌تواند صدها فایل داشته باشد. و یک هشدار: دکمهٔ <strong>Discard Changes</strong> تغییرات را واقعاً پاک می‌کند؛ قبل از زدنش مطمئن شوید.</p>
<p>در جلسهٔ ۴ همین Git را از ترمینال و با نصب کامل ادامه می‌دهیم؛ اگر امروز فقط با رابط گرافیکی راحت‌ترید، همین کافی است.</p>
<hr />
<h2>۱۰. تمرین: شکل خودت را بساز</h2>
<p>به‌جای PM2.5، یکی از این دو را انتخاب کنید: NO2 یا دما. یک اسکریپت بسازید که پراکندگی آن متغیر با پذیرش تنفسی، خط رگرسیون، بازهٔ اطمینان و یک نمودار توزیع را رسم کند و شیب، R² و بازهٔ اطمینان را چاپ کند.</p>
<p>بعد شکل همسایه را نقد کنید. این هشت خط، چک‌لیست نقد است:</p>
<ol>
<li>واحد هر محور نوشته شده؟</li>
<li>محور ستونی از صفر شروع می‌شود؟ اگر نه، بریده‌شدن اعلام شده؟</li>
<li>n (تعداد مشاهده) جایی آمده؟</li>
<li>زبان نتیجه، علّی نیست؟ («مرتبط است» به‌جای «باعث می‌شود»)</li>
<li>راهنما روی داده نیفتاده؟</li>
<li>فقط با رنگ، پیام نداده؟ (قرمز/سبز برای کوررنگ‌ها کافی نیست)</li>
<li><code>r</code> و <code>R²</code> قاطی نشده‌اند؟</li>
<li>رگرسیون بدون بازهٔ اطمینان یا خطای استاندارد گزارش نشده؟</li>
</ol>
<p>یک شکل بد را عمداً بسازید و نشان دهید: <code>plt.ylim(40, 60)</code> روی نمودار ستونی، رنگ قرمز و سبز، و عنوانی که هیچ چیزی نمی‌گوید. بعد بگویید چه چیزی را باید عوض کرد.</p>
<hr />
<h2>۱۱. جمع‌بندی و تکلیف</h2>
<p>چهار چیزی که از امروز می‌برید:</p>
<ol>
<li>محیط مجازی + <code>requirements.txt</code> یعنی «پروژه‌ام روی هر کامپیوتری باز می‌شود».</li>
<li>دادهٔ خام را دست نمی‌زنیم؛ هر تصمیم پاک‌سازی را می‌نویسیم.</li>
<li>آمار یعنی «برآورد + عدم‌قطعیت + محدودیت»، نه یک عدد تنها.</li>
<li>ایجنت می‌نویسد، شما داوری می‌کنید.</li>
</ol>
<p><strong>تکلیف:</strong> شکل چهارپنلی را با یک متغیر دیگر کامل کنید؛ محیط را از <code>requirements.txt</code> دوباره بسازید؛ در سه جمله شیب، بازهٔ اطمینان و یک محدودیت را توضیح دهید؛ و یک کامیت بزنید. اگر خواستید، به‌جای <code>np.polyfit</code> از <code>scipy.stats.linregress</code> استفاده کنید. محیط مجازی را نگه دارید؛ جلسهٔ ۴ همان را لازم دارد.</p>
<p><strong>جلسهٔ بعد:</strong> دادهٔ واقعی، تقسیم train/test، جنگل تصادفی و تلهٔ نشت داده.</p>
<hr />
<h2>۱۲. پرسش‌های پرتکرار و واژه‌نامه</h2>
<table><thead><tr><th>پرسش</th><th>پاسخ کوتاه</th></tr></thead><tbody><tr><td>چرا این‌قدر پاک‌سازی؟</td><td>چون نمودار و مدل روی دادهٔ کثیف، نتیجهٔ کثیف می‌دهد.</td></tr><tr><td><code>NaN</code> بگذارم یا صفر؟</td><td>اگر معنی «اندازه‌گیری نشده» دارد، <code>NaN</code>؛ صفر یعنی مقدار واقعی صفر.</td></tr><tr><td>چرا <code>np.polyfit</code> و نه statsmodels؟</td><td>برای یک خط ساده کافی است؛ p-value و جدول کامل بعداً.</td></tr><tr><td>نمودار را در Word بگذارم؟</td><td>PNG با dpi ۳۰۰ برای Word خوب است؛ برای مقاله معمولاً PDF برداری بهتر است.</td></tr><tr><td>چرا نام شهرها انگلیسی است؟</td><td>در داده و نمودار علمی، نام لاتین استاندارد قابل جست‌وجوتر است.</td></tr><tr><td>ایجنت کد را خراب کرد، چه کنم؟</td><td>اگر کامیت کرده باشید، برمی‌گردید؛ برای همین Git را جدی بگیرید.</td></tr></tbody></table>
<table><thead><tr><th>واژه</th><th>معنی</th></tr></thead><tbody><tr><td>DataFrame</td><td>جدول داده در pandas؛ سطر و ستون با برچسب</td></tr><tr><td>NaN</td><td>مقدار گمشده یا نامعتبر</td></tr><tr><td>Outlier</td><td>مقداری که از بقیهٔ داده خیلی دور است</td></tr><tr><td>IQR</td><td>فاصلهٔ بین چارک اول و سوم؛ معیار پراکندگی</td></tr><tr><td>Regression</td><td>مدلی که رابطهٔ یک متغیر با متغیرهای دیگر را تخمین می‌زند</td></tr><tr><td>Confounder</td><td>متغیر سوم که رابطهٔ دو متغیر را گمراه می‌کند</td></tr><tr><td>Reproducible</td><td>قابل بازتولید؛ هر کس با همان ورودی‌ها به همان خروجی برسد</td></tr></tbody></table>
<p>اگر جایی گیر کردید، اول پیام خطا را از خط آخر بخوانید، بعد بخش مربوطه را دوباره ببینید. سؤال پرسیدن سریع‌تر از حدس زدن است.</p>`,
  },
  {
    slug: "python-workshop-session-4",
    title: "کارگاه پایتون، جلسهٔ ۴: داده‌های واقعی هوای تهران، نمودار و مدل‌سازی",
    excerpt: "از دادهٔ واقعی ۲۲ ایستگاه هوای تهران تا گزارش اکسل، نمودار، خوشه‌بندی ایستگاه‌ها و پیش‌بینی PM2.5 با scikit-learn — با یک بخش کوتاه دربارهٔ نصب و استفاده از Git.",
    author: "استودیو کدولوژی",
    tags: ["پایتون", "کارگاه", "علم داده"],
    coverUrl: "/images/blog/cover-python-session-4.svg",
    publishedAt: "2026-11-27T11:00:00+03:30",
    contentHtml: `<p>جلسهٔ چهارم کارگاه پایتون، جلسهٔ «دادهٔ واقعی، نمودار، مدل» است. تا حالا روی دادهٔ تمرینی کار کردیم؛ امروز سراغ دادهٔ واقعی هوای تهران می‌رویم: ۲۲ ایستگاه سنجش کیفیت هوا، چند سال اندازه‌گیری، و کلی سؤال بهداشت محیطی. قرار نیست خودمان کد بنویسیم؛ قرار است ایجنت را هدایت کنیم، خروجی‌اش را داوری کنیم و از نتیجه دفاع کنیم.</p>
<div data-embed="aparat" data-src="https://www.aparat.com/embed/hecygkr"></div>
<p><a href="https://www.aparat.com/v/hecygkr" title="تماشای ویدیوی جلسه در آپارات" target="_blank" rel="noopener noreferrer">تماشای ویدیو در آپارات</a> — اگر پخش‌کنندهٔ بالا باز نشد.</p>
<div data-callout="info" data-callout-title="این بار داده واقعی است"><p data-callout-title>این بار داده واقعی است</p><div data-callout-body><p>داده‌های این جلسه از مجموعه‌های عمومی و قابل دانلود می‌آیند. نتیجه‌ها به نسخهٔ دانلود، بازهٔ زمانی و کیفیت ایستگاه‌ها وابسته‌اند؛ پس تاریخ دانلود را یادداشت کنید و در گزارش بنویسید. مسئولیت رعایت شرایط استفادهٔ هر منبع با خودتان است.</p></div></div>
<p>مسیر جلسه:</p>
<pre data-language="text"><code>گیت  →  شناخت داده  →  کاوش  →  پاک‌سازی  →  آمار  →  اکسل  →  نمودار  →  خوشه‌بندی  →  رگرسیون  →  چالش</code></pre>
<hr />
<h2>قبل از شروع — گیت در ده دقیقه</h2>
<p>در جلسهٔ قبل یک کامیت با رابط گرافیکی VS Code زدیم. امروز همان کار را از ترمینال انجام می‌دهیم. دلیلش ساده است: از این جلسه به بعد، ایجنت فایل‌ها را زیاد عوض می‌کند و Git تنها راه برگشت است. اگر Git را بلد نباشید، یک تغییر بد می‌تواند یک ساعت کار را از بین ببرد.</p>
<h3>نصب</h3>
<table><thead><tr><th>سیستم</th><th>دستور یا راه</th></tr></thead><tbody><tr><td>ویندوز</td><td><code>winget install --id Git.Git -e --source winget</code> یا نصب از <a href="https://git-scm.com/download/win" target="_blank" rel="noopener noreferrer">git-scm.com</a></td></tr><tr><td>macOS</td><td><code>xcode-select --install</code> یا <code>brew install git</code></td></tr><tr><td>لینوکس (دبیان/اوبونتو)</td><td><code>sudo apt install git</code></td></tr></tbody></table>
<p>بعد از نصب، ترمینال را ببندید و دوباره باز کنید، سپس چک کنید:</p>
<pre data-language="bash"><code>git --version</code></pre>
<p>اگر شمارهٔ نسخه چاپ شد، نصب درست است. اگر <code>command not found</code> گرفتید، ترمینال را کامل ببندید و دوباره باز کنید.</p>
<h3>تنظیم یک‌باره</h3>
<pre data-language="bash"><code>git config --global user.name "نام و نام خانوادگی"
git config --global user.email "you@example.com"
git config --global init.defaultBranch main
git config --global core.editor "code --wait"</code></pre>
<p>این چهار خط فقط یک‌بار لازم است. نام و ایمیل روی هر کامیت ثبت می‌شود؛ اگر با GitHub کار می‌کنید، همان ایمیلی را بدهید که در حساب GitHub دارید.</p>
<h3>شروع پروژه</h3>
<pre data-language="bash"><code>cd workshop
git init
git status</code></pre>
<p><code>git init</code> یک پوشهٔ مخفی <code>.git</code> می‌سازد که تاریخ پروژه در آن نگه داشته می‌شود. <code>git status</code> می‌گوید الان چه چیزی تغییر کرده و چه چیزی آمادهٔ ثبت است.</p>
<h3>قبل از اولین کامیت: فایل .gitignore</h3>
<p>این فایل به Git می‌گوید چه چیزهایی را ندیده بگیرد. قبل از اولین کامیت بسازید:</p>
<pre data-language="text"><code>.venv/
__pycache__/
.ipynb_checkpoints/</code></pre>
<p>پوشهٔ <code>.venv</code> می‌تواند صدها فایل داشته باشد و هیچ‌کدام برای هم‌تیمی مفید نیست؛ کافی است <code>requirements.txt</code> را داشته باشد. فایل‌های دادهٔ حجیم را هم اگر لازم نیست، کامیت نکنید.</p>
<h3>چرخهٔ روزانه</h3>
<pre data-language="bash"><code>git status
git add .
git commit -m "load and explore Tehran air data"
git log --oneline
git diff</code></pre>
<p>ترتیب کار: تغییر بده، <code>status</code> ببین، <code>add</code> کن، <code>commit</code> بزن. پیام کامیت را طوری بنویسید که شش ماه بعد هم بفهمید چه کاری بوده؛ «update» و «fix» پیام نیستند.</p>
<p>قبل از اینکه از ایجنت بخواهید فایلی را بازنویسی کند، کامیت کنید. بعد از تغییر هم Diff را ببینید. اگر نتیجه بد بود:</p>
<pre data-language="bash"><code>git restore scripts/explore.py</code></pre>
<p><strong>هشدار:</strong> <code>git restore</code> تغییراتِ ثبت‌نشدهٔ آن فایل را واقعاً پاک می‌کند. قبل از زدنش مطمئن شوید که چیزی را که لازم دارید از دست نمی‌دهید.</p>
<h3>اختیاری: شاخه و GitHub</h3>
<pre data-language="bash"><code>git checkout -b experiment
git switch main</code></pre>
<p>شاخه یعنی یک مسیر آزمایشی که نسخهٔ اصلی را خراب نمی‌کند. اگر خواستید پروژه را روی GitHub بگذارید:</p>
<pre data-language="bash"><code>git remote add origin https://github.com/USER/REPO.git
git push -u origin main</code></pre>
<p>هیچ‌وقت توکن یا رمز را داخل فایل پروژه نگذارید. اگر GitHub از شما توکن خواست، همان‌جا در پنجرهٔ سیستم واردش کنید، نه در کد.</p>
<h3>چک‌پوینت</h3>
<p><code>git log --oneline</code> باید حداقل یک کامیت نشان بدهد و <code>git status</code> باید بگوید <code>nothing to commit, working tree clean</code>. اگر پیام دیگری دید، همان را بخوانید؛ Git معمولاً خودش می‌گوید قدم بعدی چیست.</p>
<hr />
<h2>۱. داده‌ها از کجا می‌آیند؟</h2>
<p>چهار منبع پیشنهادی داریم. برای تمرین اصلی این جلسه فقط اولی لازم است؛ بقیه برای تکلیف و علاقه‌مندان است.</p>
<table><thead><tr><th>مجموعه</th><th>چه چیزی دارد</th><th>کجا</th></tr></thead><tbody><tr><td>Tehran air quality</td><td>دادهٔ زمینی ۲۲ ایستگاه، دادهٔ ماهواره‌ای، ترافیک و هواشناسی</td><td><a href="https://www.kaggle.com/datasets/sawdi777/tehran-air-quality-full-sat-traffic-metrology" target="_blank" rel="noopener noreferrer">Kaggle</a></td></tr><tr><td>Iran AQI</td><td>شاخص کیفیت هوا در قالب اکسل</td><td><a href="https://data.mendeley.com/datasets/d98v5fkjhs/1" target="_blank" rel="noopener noreferrer">Mendeley Data</a></td></tr><tr><td>Iran economics, social and environmental</td><td>سری‌های زمانی ۱۹۶۰ تا ۲۰۲۲ بانک جهانی</td><td><a href="https://www.kaggle.com/datasets/alireza151/iran-economics-social-and-environmental-timeseries" target="_blank" rel="noopener noreferrer">Kaggle</a></td></tr><tr><td>Water quality</td><td>دادهٔ آب، حدود ۲۴۰ مگابایت؛ نسخهٔ کوچک‌تر آب آشامیدنی هم هست</td><td><a href="https://www.kaggle.com/datasets/sukhmandeepsinghbrar/water-quality" target="_blank" rel="noopener noreferrer">Kaggle</a> / <a href="https://www.kaggle.com/datasets/adityakadiwal/water-potability" target="_blank" rel="noopener noreferrer">Potability</a></td></tr></tbody></table>
<h3>۱.۱ پیش‌نیازها</h3>
<p>همان محیط مجازی جلسهٔ قبل را دارید. اگر از صفر شروع می‌کنید، اول آن را بسازید و بعد این چهار کتابخانه را نصب کنید:</p>
<pre data-language="bash"><code>python -m pip install pandas matplotlib openpyxl scikit-learn</code></pre>
<p><code>openpyxl</code> برای خواندن و نوشتن فایل اکسل لازم است و <code>scikit-learn</code> برای خوشه‌بندی و مدل. اگر قبلاً pandas و matplotlib را نصب کرده‌اید، همان‌ها به‌روز می‌مانند.</p>
<h3>۱.۲ فایل اصلی</h3>
<p>بعد از دانلود و استخراج، معمولاً این فایل‌ها را می‌بینید:</p>
<table><thead><tr><th>فایل</th><th>کاربرد</th></tr></thead><tbody><tr><td><code>ground_data_{id}.csv</code></td><td>دادهٔ هر ایستگاه به‌صورت جداگانه</td></tr><tr><td><code>combined_ground_data.csv</code></td><td>همهٔ ایستگاه‌ها در یک فایل؛ نقطهٔ شروع ما</td></tr><tr><td><code>satellite_data_combined.csv</code></td><td>دادهٔ ماهواره‌ای؛ برای مقایسه و ماژول پیشرفته</td></tr></tbody></table>
<p>اول فایل ترکیبی را بردارید. اگر نام ستون‌ها در نسخهٔ شما فرق داشت، با <code>df.columns.tolist()</code> ببینید و اسم‌ها را در کد تطبیق بدهید؛ کورکورانه کد نزنید.</p>
<hr />
<h2>۲. ایجنت را هدایت کنیم</h2>
<p>در این جلسه شما «تحلیلگر» هستید و Kilo Code «برنامه‌نویس». تحلیلگر سؤال می‌پرسد، برنامه‌نویس کد می‌زند، و هر دو خروجی را چک می‌کنند. پرامپت خوب پنج بخش دارد:</p>
<table><thead><tr><th>بخش</th><th>مثال</th></tr></thead><tbody><tr><td>ورودی</td><td>فایل <code>data/combined_ground_data.csv</code> با ستون‌های …</td></tr><tr><td>عملیات دقیق</td><td>میانگین ماهانهٔ PM2.5 را برای هر ایستگاه حساب کن</td></tr><tr><td>محدودیت</td><td>دادهٔ خام را عوض نکن؛ کتابخانهٔ جدید نصب نکن</td></tr><tr><td>خروجی</td><td>یک جدول چاپ‌شده و یک فایل CSV</td></tr><tr><td>تأیید</td><td>بعد از اجرا، تعداد ردیف‌ها و چند مقدار نمونه را چاپ کن</td></tr></tbody></table>
<p>نمونه:</p>
<pre data-language="text"><code>Context: فایل data/combined_ground_data.csv را داریم؛ ستون‌ها station، date، pm25، pm10، no2، co، so2، o3 هستند.
Goal: یک اسکریپت به اسم m1_explore.py بساز که shape، نام ستون‌ها، تعداد گمشده‌ها،
      ردیف‌های تکراری، تعداد ایستگاه‌ها، بازهٔ تاریخ و تعداد مقادیر منفی را چاپ کند.
Constraints: فایل خام را تغییر نده؛ فقط pandas؛ هیچ کتابخانهٔ جدیدی نصب نکن.
Expected: اجرای python m1_explore.py خروجی خوانا بدهد و در پایان یک جدول خلاصه چاپ کند.
Verification: بعد از ساخت، خودت یک بار اجرا کن و خطاها را قبل از تحویل رفع کن.</code></pre>
<p>سه قانون داوری را از جلسهٔ قبل تکرار می‌کنیم: Diff‌ای را که نمی‌فهمید تأیید نکنید، قبل از باور کردن اجرا کنید، و یک عدد را دستی چک کنید.</p>
<hr />
<h2>۳. گام ۱ — کاوش</h2>
<pre data-language="python"><code>import pandas as pd

df = pd.read_csv("data/combined_ground_data.csv")

print(df.shape)
print(df.columns.tolist())
print(df.info())
print(df.isna().sum())
print(df.duplicated().sum())
print(df.describe().round(2))</code></pre>
<p>این پنجرهٔ اول مهم است: اگر تعداد ایستگاه‌ها ۲۲ نبود، اگر بازهٔ تاریخ خالی بود، یا اگر ستون عددی به‌صورت متن آمده بود، همان‌جا بایستید. پاک‌سازی روی داده‌ای که ساختارش را نمی‌فهمید، فقط اشتباه را مرتب می‌کند.</p>
<h3>چک‌پوینت کاوش</h3>
<table><thead><tr><th>پرسش</th><th>چه چیزی باید ببینید</th></tr></thead><tbody><tr><td>چند ایستگاه؟</td><td>حدود ۲۲ ایستگاه یکتا</td></tr><tr><td>بازهٔ زمانی؟</td><td><code>date.min()</code> و <code>date.max()</code> منطقی و پیوسته</td></tr><tr><td>ستون‌های عددی؟</td><td>PM2.5، PM10، NO2، CO، SO2، O3 باید عددی باشند</td></tr><tr><td>مقدار منفی؟</td><td>هر منفی یعنی خطای سنسور</td></tr><tr><td>ردیف تکراری؟</td><td>هر تکرار یعنی یک مشاهده دوبار شمرده شده</td></tr></tbody></table>
<hr />
<h2>۴. گام ۲ — پاک‌سازی و دسته‌بندی</h2>
<p>هر تصمیم پاک‌سازی را یادداشت کنید. این جدول، دفتر تصمیم‌های شماست:</p>
<table><thead><tr><th>مشکل</th><th>تصمیم</th><th>دلیل</th></tr></thead><tbody><tr><td>ردیف تکراری</td><td>حذف</td><td>یک مشاهده دوبار شمرده می‌شود</td></tr><tr><td>غلظت منفی</td><td>تبدیل به <code>NaN</code></td><td>غلظت منفی فیزیکی نیست</td></tr><tr><td>گمشدهٔ کوتاه در یک ایستگاه</td><td>درون‌یابی زمانی</td><td>فاصلهٔ کوتاه را می‌شود با همسایه‌ها پر کرد</td></tr><tr><td>گمشدهٔ طولانی</td><td>میانهٔ همان ایستگاه</td><td>حدس محافظه‌کارانه‌تر از میانگین است</td></tr><tr><td>واحد اشتباه</td><td>اصلاح با ضریب</td><td>مقدار هزار برابر یعنی واحد عوض شده</td></tr></tbody></table>
<pre data-language="python"><code>import numpy as np

df["date"] = pd.to_datetime(df["date"], errors="coerce")
df = df.dropna(subset=["date"]).sort_values(["station", "date"])
df = df.drop_duplicates()

pollutants = ["pm25", "pm10", "no2", "co", "so2", "o3"]

for col in pollutants + ["temperature"]:
    df[col] = pd.to_numeric(df[col], errors="coerce")

for col in pollutants:
    df.loc[df[col] &lt; 0, col] = np.nan

for col in pollutants + ["temperature"]:
    df[col] = df.groupby("station")[col].transform(
        lambda s: s.interpolate(limit_direction="both")
    )
    df[col] = df.groupby("station")[col].transform(
        lambda s: s.fillna(s.median())
    )

print(df[pollutants].isna().sum().sum())</code></pre>
<p>درون‌یابی فقط برای فاصله‌های کوتاه است. اگر یک ایستگاه ماه‌ها خاموش بوده، پر کردنش با میانه یعنی ساختن داده‌ای که نداشته‌ایم؛ در آن حالت بهتر است آن ایستگاه را از تحلیل کنار بگذارید و در گزارش بنویسید.</p>
<h3>۴.۱ تاریخ، فصل و دستهٔ کیفیت هوا</h3>
<pre data-language="python"><code>df["Year"] = df["date"].dt.year
df["Month"] = df["date"].dt.month
df["DayOfWeek"] = df["date"].dt.day_name()

season_map = {12: "Winter", 1: "Winter", 2: "Winter",
              3: "Spring", 4: "Spring", 5: "Spring",
              6: "Summer", 7: "Summer", 8: "Summer",
              9: "Autumn", 10: "Autumn", 11: "Autumn"}
df["Season"] = df["Month"].map(season_map)

bins = [0, 12.1, 35.5, 55.5, 150.5, np.inf]
labels = ["Good", "Moderate", "Unhealthy for Sensitive Groups",
          "Unhealthy", "Very Unhealthy or Hazardous"]
df["Air_Quality_Category"] = pd.cut(
    df["pm25"], bins=bins, labels=labels, right=False
)

df.to_csv("data/tehran_air_clean.csv", index=False)</code></pre>
<p>این آستانه‌ها استاندارد آمریکایی (US EPA) هستند، نه رهنمود جهانی. برای گزارش علمی، نام استاندارد و سالش را بنویسید. رهنمود ۲۴ساعتهٔ سازمان جهانی بهداشت برای PM2.5 عدد ۱۵ میکروگرم بر مترمکعب است؛ ۳۵ آستانهٔ «ناسالم برای گروه‌های حساس» است. این دو را قاطی نکنید.</p>
<hr />
<h2>۵. گام ۳ — آمار بهداشت محیط</h2>
<pre data-language="python"><code>print(df[["pm25", "pm10", "no2", "co", "so2", "o3"]].describe(
    percentiles=[.25, .5, .75, .95, .99]
).round(1))

print("skew:", round(df["pm25"].skew(), 2))

q1, q3 = df["pm25"].quantile([.25, .75])
iqr = q3 - q1
print("IQR upper fence:", round(q3 + 1.5 * iqr, 1))

print("above WHO 15:", round((df["pm25"] &gt;= 15).mean() * 100, 1), "%")
print("above 35.5:", round((df["pm25"] &gt;= 35.5).mean() * 100, 1), "%")

by_station = df.groupby("station")["pm25"].mean().sort_values()
print(by_station.head(5))
print(by_station.tail(5))</code></pre>
<p>سه عدد را همیشه با هم گزارش کنید: میانگین، میانه و صدک ۹۵. اگر میانگین از میانه خیلی بالاتر باشد، توزیع به سمت آلودگی کشیده شده است. صدک ۹۵ می‌گوید «روزهای بد چقدر بد هستند» و برای بهداشت عمومی از میانگین مهم‌تر است.</p>
<p>درصد روزهای بالای ۱۵ و بالای ۳۵٫۵ را با نام استاندارد گزارش کنید. «۹۰٪ روزها بالای حد» بدون گفتن کدام حد، جملهٔ بی‌معنایی است.</p>
<hr />
<h2>۶. گام ۴ — گزارش اکسل</h2>
<pre data-language="python"><code>monthly = df.groupby("Month").agg(
    pm25_mean=("pm25", "mean"),
    pm25_max=("pm25", "max"),
    no2_mean=("no2", "mean"),
)
monthly["pm25_change_pct"] = monthly["pm25_mean"].pct_change() * 100
monthly["pm25_rolling3"] = monthly["pm25_mean"].rolling(3).mean()

seasonal = df.groupby("Season")[["pm25", "no2", "temperature"]].mean()
pivot = df.pivot_table(index="station", columns="Month",
                       values="pm25", aggfunc="mean")
health = pd.crosstab(df["Air_Quality_Category"], df["Season"],
                     normalize="columns") * 100

with pd.ExcelWriter("tehran_air_executive_report.xlsx") as writer:
    monthly.to_excel(writer, sheet_name="Monthly_Trend")
    seasonal.to_excel(writer, sheet_name="Seasonal_Summary")
    pivot.to_excel(writer, sheet_name="Station_vs_Month")
    health.to_excel(writer, sheet_name="Health_Risk_Summary")</code></pre>
<p>چهار شیت، چهار سؤال: روند ماهانه چه می‌گوید؟ کدام فصل بدتر است؟ کدام ایستگاه در کدام ماه بدتر است؟ و در هر فصل چند درصد روزها در هر دستهٔ کیفیت هوا هستند؟ گزارش اکسل بدون این چهار جواب، فقط یک فایل است.</p>
<hr />
<h2>۷. نمودارها</h2>
<p>چهار شکل بسازید و هر کدام را با یک جمله توضیح بدهید:</p>
<ol>
<li><code>monthly_pm25_trend.png</code> — روند ماهانهٔ PM2.5 (خطی).</li>
<li><code>seasonal_pm25.png</code> — مقایسهٔ فصل‌ها (جعبه‌ای).</li>
<li><code>pm25_distribution.png</code> — توزیع PM2.5 (هیستوگرام با خط میانه).</li>
<li><code>top10_polluted_stations.png</code> — ۱۰ ایستگاه آلوده (ستونی، از صفر).</li>
</ol>
<pre data-language="python"><code>import matplotlib.pyplot as plt

monthly = df.groupby(df["date"].dt.to_period("M"))["pm25"].mean()
monthly.index = monthly.index.to_timestamp()

fig, ax = plt.subplots(figsize=(8, 4))
ax.plot(monthly.index, monthly.values, color="#0072B2", linewidth=1.4)
ax.set_ylabel("PM2.5 (µg/m³)")
ax.set_title("میانگین ماهانهٔ PM2.5")
fig.tight_layout()
fig.savefig("charts/monthly_pm25_trend.png", dpi=150)
plt.close(fig)</code></pre>
<p>نکتهٔ فنی: اگر نمودار را در حلقه می‌سازید، بعد از هر شکل <code>plt.close(fig)</code> بزنید؛ وگرنه شکل‌ها روی هم انبار می‌شوند و حافظه پر می‌شود. <code>savefig</code> همیشه قبل از بستن.</p>
<hr />
<h2>۸. خوشه‌بندی ایستگاه‌ها</h2>
<p>هدف: بفهمیم ایستگاه‌ها از نظر «ترکیب آلاینده‌ها» به چند خانوادهٔ شبیه تقسیم می‌شوند؛ نه اینکه کدام «بهترین» است.</p>
<pre data-language="python"><code>from sklearn.preprocessing import StandardScaler
from sklearn.cluster import KMeans

features = ["pm25", "pm10", "no2", "co", "so2", "o3"]
profile = df.groupby("station")[features].mean().dropna()

X = StandardScaler().fit_transform(profile)
km = KMeans(n_clusters=3, random_state=42, n_init=10)
profile["cluster"] = km.fit_predict(X)

print(profile.groupby("cluster")[features].mean().round(1))</code></pre>
<p>سه نکته:</p>
<ul>
<li><strong>مقیاس مهم است.</strong> بدون <code>StandardScaler</code>، ستونی با عدد بزرگ‌تر (مثلاً CO) همه‌چیز را قبضه می‌کند.</li>
<li><strong>k را شما انتخاب کرده‌اید.</strong> سه خوشه یعنی «سه گروه»، نه «سه حقیقت». اگر k را عوض کنید، گروه‌ها عوض می‌شوند.</li>
<li><strong>خوشه رتبه نیست.</strong> خوشهٔ ۱ بدتر از خوشهٔ ۰ نیست؛ فقط ترکیب متفاوتی دارد.</li>
</ul>
<p>برای شکل، NO2 را روی محور افقی و PM2.5 را روی محور عمودی بگذارید و نقطه‌ها را با رنگ خوشه نشان بدهید. راهنما و نام ایستگاه‌های شاخص را فراموش نکنید.</p>
<hr />
<h2>۹. پیش‌بینی PM2.5</h2>
<p>حالا یک مدل ساده: با آلاینده‌های دیگر و دما، PM2.5 را پیش‌بینی کنیم. اول رابطه‌ها را ببینید، بعد مدل بسازید:</p>
<pre data-language="python"><code>features = ["pm10", "no2", "co", "so2", "o3", "temperature"]
model_df = df.dropna(subset=features + ["pm25"])

print(model_df[features + ["pm25"]].corr().round(2))

from sklearn.model_selection import train_test_split
from sklearn.linear_model import LinearRegression
from sklearn.metrics import r2_score, mean_absolute_error

X = model_df[features]
y = model_df["pm25"]
X_train, X_test, y_train, y_test = train_test_split(
    X, y, test_size=0.2, random_state=42
)

model = LinearRegression().fit(X_train, y_train)
pred = model.predict(X_test)

print("R2:", round(r2_score(y_test, pred), 2))
print("MAE:", round(mean_absolute_error(y_test, pred), 1))</code></pre>
<p>تفسیر R²: مدل چند درصد از تغییرات PM2.5 را توضیح می‌دهد. تفسیر MAE: به‌طور میانگین چند میکروگرم بر مترمکعب خطا دارد. هیچ‌کدام نمی‌گویند مدل «درست» است.</p>
<h3>تلهٔ نشت داده</h3>
<p>اگر <code>Air_Quality_Category</code> را به ویژگی‌ها اضافه کنید، مدل تقریباً کامل می‌شود — چون این ستون از خود PM2.5 ساخته شده است. این «نشت داده» (data leakage) است و در گزارش واقعی فاجعه. هر ستونی که بعد از هدف ساخته می‌شود یا از آن مشتق شده، باید از ویژگی‌ها حذف شود.</p>
<p>نکتهٔ دوم: تقسیم تصادفی برای دادهٔ سری زمانی خوش‌بینانه است، چون ردیف‌های مجاور زمان تقریباً یکی‌اند. در گزارش بنویسید که تقسیم تصادفی انجام شده و این یکی از محدودیت‌های کار است؛ در جلسهٔ ۶ تقسیم زمانی را جدی می‌گیریم.</p>
<hr />
<h2>۱۰. چالش کلاسی</h2>
<p>یکی را انتخاب کنید و در پنج دقیقه جوابش را با یک شکل نشان بدهید:</p>
<ol>
<li><strong>اثر آخر هفته:</strong> PM2.5 در پنجشنبه و جمعه با شنبه تا چهارشنبه چه تفاوتی دارد؟</li>
<li><strong>بدترین روز:</strong> کدام تاریخ بالاترین میانگین PM2.5 را داشته و کدام ایستگاه‌ها در آن روز بدتر بوده‌اند؟</li>
<li><strong>رابطهٔ NO2 و CO:</strong> این همبستگی در کدام ایستگاه‌ها قوی‌تر است؟ چرا؟</li>
<li><strong>روزهای ناسالم در سال:</strong> تعداد روزهای بالای ۳۵٫۵ در هر سال چه روندی دارد؟</li>
</ol>
<pre data-language="python"><code>df["is_weekend"] = df["DayOfWeek"].isin(["Thursday", "Friday"])
print(df.groupby("is_weekend")["pm25"].mean())

worst_day = df.groupby("date")["pm25"].mean().idxmax()
print(worst_day)

unhealthy = df[df["pm25"] &gt;= 35.5]
print(unhealthy.groupby("Year").size())</code></pre>
<hr />
<h2>۱۱. تکلیف و ماژول‌های پیشرفته</h2>
<p><strong>تکلیف:</strong> یکی از مجموعه‌های تکمیلی را بردارید (AQI اکسل، سری زمانی بانک جهانی یا دادهٔ آب)، یک گزارش اکسل چهارشیتی بسازید، سه نمودار با زیرنویس کامل اضافه کنید، یک مدل ساده آموزش بدهید و در دو پاراگراف بنویسید چه چیزی یاد گرفتید و چه محدودیتی دارد.</p>
<p>اگر جلوتر بودید، این چهار ماژول را امتحان کنید:</p>
<ul>
<li><strong>pandas پیشرفته:</strong> خواندن دسته‌ای فایل‌های <code>ground_data_*.csv</code>، تبدیل ستون‌ها به <code>category</code> برای صرفه‌جویی حافظه، ادغام دادهٔ زمینی و ماهواره‌ای، و میانگین متحرک هفت‌روزه.</li>
<li><strong>matplotlib پیشرفته:</strong> داشبورد ۲×۲، محور دوم با <code>twinx</code>، نمودار ستونی ۱۰۰٪ و نقشهٔ حرارتی ایستگاه-ماه.</li>
<li><strong>scikit-learn پیشرفته:</strong> <code>Pipeline</code> و <code>ColumnTransformer</code>، جنگل تصادفی برای هشدار «هوای ناسالم»، ماتریس درهم‌ریختگی و اهمیت ویژگی‌ها.</li>
<li><strong>اعتبارسنجی:</strong> PCA، اعتبارسنجی ۵-تایی و مقایسهٔ LinearRegression، Ridge و HistGradientBoostingRegressor.</li>
</ul>
<hr />
<h2>۱۲. بانک پرامپت و جلسات بعد</h2>
<p>سه پرامپت آماده برای بعد:</p>
<pre data-language="text"><code>همهٔ فایل‌های ground_data_*.csv را بخوان، ستون‌ها را یکسان کن و یک CSV ترکیبی بساز؛
تعداد ردیف هر فایل را قبل و بعد از ادغام چاپ کن.

سری زمانی ۶۰ سالهٔ بانک جهانی را بخوان و روند سه شاخص محیط‌زیستی را در سه نمودار نشان بده؛
همهٔ محورها باید واحد و منبع داشته باشند.

برای دادهٔ آب آشامیدنی یک Pipeline با StandardScaler و RandomForestClassifier بساز،
با اعتبارسنجی متقابل ارزیابی کن و ماتریس درهم‌ریختگی را رسم کن.</code></pre>
<p><strong>جلسهٔ بعد:</strong> رسم دادهٔ مکانی و متن فارسی در نمودار. <strong>جلسهٔ ششم:</strong> تنظیم فراپارامتر و سری‌های زمانی پیشرفته.</p>
<p>اگر جایی گیر کردید: اول پیام خطا را از آخر بخوانید، بعد <code>git diff</code> را ببینید، و اگر باز هم روشن نشد از ایجنت بخواه فقط توضیح بدهد، نه اینکه کد را عوض کند.</p>
<hr />
<h2>۱۳. پرسش‌های پرتکرار</h2>
<table><thead><tr><th>پرسش</th><th>پاسخ کوتاه</th></tr></thead><tbody><tr><td>دانلود داده چقدر طول می‌کشد؟</td><td>به شبکه بستگی دارد؛ فایل ترکیبی زمینی از بقیه کوچک‌تر است و برای شروع کافی است.</td></tr><tr><td>نام ستون‌ها با کد یکی نیست</td><td>اول <code>df.columns.tolist()</code> را ببینید و اسم‌ها را در کد عوض کنید؛ کد را بدون تطبیق اجرا نکنید.</td></tr><tr><td>یک ایستگاه بیشتر داده ندارد</td><td>آن را از تحلیل کنار بگذارید و در گزارش بنویسید؛ پر کردن طولانی، ساختن داده است.</td></tr><tr><td>هنگام نوشتن اکسل خطا می‌گیرم</td><td><code>openpyxl</code> نصب نیست یا فایل در اکسل باز است؛ هر دو را چک کنید.</td></tr><tr><td>KMeans هشدار می‌دهد</td><td><code>n_init=10</code> را صریح بدهید و <code>random_state</code> را ثابت نگه دارید.</td></tr><tr><td>R² مدل پایین است</td><td>طبیعی است؛ دادهٔ محیطی پرنویز است. MAE و محدودیت‌ها را هم گزارش کنید.</td></tr></tbody></table>
<p>تحویل نهایی این جلسه: فایل تمیز، گزارش اکسل چهارشیتی، چهار نمودار با زیرنویس، یک پاراگراف تفسیر و یک تاریخچهٔ Git با کامیت‌های روشن.</p>`,
  },
  {
    slug: "python-workshop-session-5",
    title: "کارگاه پایتون، جلسهٔ ۵: از دیتاست Kaggle تا اولین مدل یادگیری ماشین",
    excerpt: "از یک دیتاست ۲۱۰ هزار ردیفی هواشناسی Kaggle تا اولین مدل یادگیری ماشین: پالایش و مهندسی ویژگی با pandas، آمار پیشرفته با SciPy و scikit-learn، گالری و داشبورد Matplotlib، و ارزیابی مدل بدون نشت داده — همه با هدایت کیلوکد و بدون کدنویسی دستی.",
    author: "استودیو کدولوژی",
    tags: ["پایتون", "کارگاه", "علم داده"],
    coverUrl: "/images/blog/cover-python-session-5.svg",
    publishedAt: "2026-12-04T11:00:00+03:30",
    contentHtml: `<p>علم داده به سبک مدرن (۱۰۰٪ ایجنت‌محور با کیلوکد): از یک دیتاست بزرگ Kaggle تا آمار پیشرفته، مصورسازی حرفه‌ای و یادگیری ماشین.</p>
<div data-embed="aparat" data-src="https://www.aparat.com/embed/ajtpq20"></div>
<p><a href="https://www.aparat.com/v/ajtpq20" title="تماشای ویدیوی جلسه در آپارات" target="_blank" rel="noopener noreferrer">تماشای ویدیو در آپارات</a> — اگر پخش‌کنندهٔ بالا باز نشد.</p>
<ul>
<li><strong>مدت زمان کارگاه:</strong> ۲ تا ۳ ساعت (قابل استفاده به عنوان راهنمای کلاس و جزوه خودآموز)</li>
<li><strong>رویکرد این جلسه:</strong> <strong>بدون کدنویسی دستی (Zero Manual Coding)!</strong> تمام اسکریپت‌ها، پردازش‌ها، نمودارها و مدل‌های یادگیری ماشین به صورت کامل توسط ایجنت <strong>کیلوکد (Kilo Code)</strong> نوشته، اجرا و عیب‌یابی می‌شوند. نقش دانشجو <strong>«کارگردان علم داده»</strong> است: طراحی پرامپت دقیق، درک مفاهیم علمی، بررسی خروجی‌ها و هدایت هوشمندانه ایجنت.</li>
<li><strong>دیتاست مرجع کلاس (فایل بزرگ از Kaggle):</strong> داده‌های ساعتی ۲۵ ساله اقلیم قزوین (<code>Iran - Qazvin Weather Hourly 2000-2024</code> — یک فایل CSV بزرگ حدود <strong>۲۰ مگابایت</strong> با بیش از <strong>۲۱۰,۰۰۰ ردیف</strong> داده واقعی!)</li>
<li><strong>ابزارهایی که قدرتشان را در کنار هم می‌بینیم:</strong> <code>Kilo Code</code> (ایجنت مجری)، <code>Pandas</code> (پردازش داده بزرگ)، <code>SciPy</code> و <code>Scikit-learn</code> (آمار پیشرفته و یادگیری ماشین)، و <code>Matplotlib</code> (مصورسازی و سفارشی‌سازی حرفه‌ای)</li>
</ul>
<hr />
<h2>نقشه راه و زمان‌بندی کارگاه (۲ تا ۳ ساعت)</h2>
<table>
<thead>
<tr>
<th>فاز</th>
<th>عنوان بخش</th>
<th>زمان پیشنهادی</th>
<th>خروجی ملموس ایجنت</th>
</tr>
</thead>
<tbody><tr>
<td><strong>فاز ۰</strong></td>
<td>تفکر ایجنت‌محور و آماده‌سازی دیتاست بزرگ Kaggle</td>
<td>۲۰ دقیقه</td>
<td>دانلود دیتاست بزرگ، ساخت ساختار پروژه و شناخت داده با حالت <code>Ask</code></td>
</tr>
<tr>
<td><strong>فاز ۱</strong></td>
<td>پالایش داده بزرگ و مهندسی ویژگی با Pandas</td>
<td>۲۵ دقیقه</td>
<td>فایل پاکسازی‌شده و غنی‌شده (مدیریت ۲۱۰ هزار ردیف، تغییر مقیاس زمانی و ویژگی‌های جدید)</td>
</tr>
<tr>
<td><strong>فاز ۲</strong></td>
<td>تحلیل‌های آماری پیشرفته با Pandas، SciPy و Scikit-learn</td>
<td>۳۵ دقیقه</td>
<td>گزارش آماری کامل (آزمون تغییر اقلیم، همبستگی خطی/غیرخطی، کشف ناهنجاری و خوشه‌بندی)</td>
</tr>
<tr>
<td><strong>فاز ۳</strong></td>
<td>گالری نمودارها و سفارشی‌سازی حرفه‌ای با Matplotlib</td>
<td>۴۵ دقیقه</td>
<td>۷ نمودار کاملاً متفاوت و یک داشبورد مدیریتی با کیفیت چاپی (<code>300 DPI</code>)</td>
</tr>
<tr>
<td><strong>فاز ۴</strong></td>
<td>ساخت، ارزیابی و تفسیر اولین مدل یادگیری ماشین با Scikit-learn</td>
<td>۴۵ دقیقه</td>
<td>مقایسه دو مدل پیش‌بینی، نمودارهای ارزیابی دقت و پیش‌بینی سناریوهای فرضی</td>
</tr>
<tr>
<td><strong>فاز ۵</strong></td>
<td>پروژه شخصی دانشجو و چالش بهینه‌سازی با ایجنت</td>
<td>۱۵ دقیقه</td>
<td>تکرار کل چرخه روی دیتاست محیط زیستی اختصاصی هر دانشجو</td>
</tr>
</tbody></table>
<hr />
<h2>فاز ۰: تفکر ایجنت‌محور و انتخاب دیتاست بزرگ از Kaggle (۲۰ دقیقه)</h2>
<h3>۰.۲. قوانین طلایی کار با حالت‌های (Modes) کیلوکد</h3>
<p>در طول این کارگاه، بسته به کاری که داریم، حالت کیلوکد را عوض می‌کنیم:</p>
<ul>
<li><strong>حالت <code>Ask</code>:</strong> برای بررسی فایل CSV بزرگ بدون دستکاری، پرسیدن معنای یک آزمون آماری یا توضیح خروجی یک نمودار.</li>
<li><strong>حالت <code>Architect</code> / <code>Plan</code>:</strong> برای طراحی نقشه کار قبل از تولید کدهای سنگین.</li>
<li><strong>حالت <code>Code</code>:</strong> برای ساخت پوشه‌ها، نصب کتابخانه‌ها، نوشتن اسکریپت‌ها و اجرای خودکار آن‌ها.</li>
<li><strong>حالت <code>Debug</code>:</strong> هر وقت خطایی رخ داد، فقط از این حالت بخواهید خطا را بخواند، ریشه‌اش را به فارسی توضیح دهد و برطرف کند.</li>
</ul>
<hr />
<h3>۰.۳. دیتاست مرجع بزرگ کلاس (از Kaggle)</h3>
<p>برای اینکه واقعاً قدرت پایتون و <code>Pandas</code> را در مقابل ابزارهای سنتی مثل اکسل (که روی فایل‌های صدها هزار ردیفی کند یا قفل می‌شود) لمس کنیم، دیتاست مرجع کلاس را یک <strong>فایل بزرگ واقعی از Kaggle</strong> انتخاب کرده‌ایم:</p>
<ul>
<li><p><strong>نام دیتاست مرجع:</strong> <code>Iran - Qazvin Weather Hourly 2000-2024</code></p>
</li>
<li><p><strong>آدرس در Kaggle:</strong> <a href="https://www.kaggle.com/datasets/mehrdat/qazvin-weather-hourly-2000-2024" target="_blank" rel="noopener noreferrer">https://www.kaggle.com/datasets/mehrdat/qazvin-weather-hourly-2000-2024</a></p>
</li>
<li><p><strong>ویژگی‌های فایل:</strong> یک فایل CSV واحد به حجم حدود <strong>۲۰ مگابایت</strong> شامل <strong>۲۵ سال داده هواشناسی ساعتی</strong> (بیش از <strong>۲۱۰,۰۰۰ ردیف</strong>!) از شهر قزوین که شاهد تغییرات اقلیمی سریع بوده است.</p>
<ul>
<li>حجم آن به قدری بزرگ است که اهمیت بهینه‌سازی، مدیریت حافظه و تجمیع زمانی (<code>Resampling</code>) در <code>Pandas</code> را نشان می‌دهد.</li>
<li>بازه ۲۵ ساله آن اجازه می‌دهد <strong>تغییر اقلیم ایران</strong> (مقایسه دهه ۲۰۰۰ با دهه ۲۰۲۰) را با <strong>آزمون فرض آماری</strong> بررسی کنیم.</li>
<li>ستون‌های عددی متعدد (دما، رطوبت، فشار، سرعت باد، بارش، تابش و...) آن برای ساخت نمودارهای چندبُعدی <code>Matplotlib</code> و یک مدل دقیق <strong>یادگیری ماشین</strong> عالی است.</li>
</ul>
</li>
</ul>
<h3>۰.۴. لیست دیتاست‌های محیط زیستی ایران در Kaggle (برای انتخاب هر دانشجو)</h3>
<p>هر دانشجو باید یکی از دیتاست‌های زیر (یا دیتاست محیط زیستی دلخواه دیگری مرتبط با ایران در Kaggle) را انتخاب و دانلود کند تا همزمان با مدرس، کل پروژه را روی دیتاست خودش با کیلوکد جلو ببرد:</p>
<ol>
<li><strong>کیفیت هوای جامع تهران (آلودگی، ماهواره، ترافیک و هواشناسی):</strong><ul>
<li><code>Tehran Air Quality FULL (Sat, Traffic, Metrology)</code></li>
<li>آدرس: <a href="https://www.kaggle.com/datasets/sawdi777/tehran-air-quality-full-sat-traffic-metrology" target="_blank" rel="noopener noreferrer">kaggle.com/datasets/sawdi777/tehran-air-quality-full-sat-traffic-metrology</a></li>
</ul>
</li>
<li><strong>پیش‌بینی کیفیت هوا در ۲۲ منطقه تهران:</strong><ul>
<li><code>Air quality Prediction: Case Study</code></li>
<li>آدرس: <a href="https://www.kaggle.com/datasets/saghar001/air-quality-prediction-case-study" target="_blank" rel="noopener noreferrer">kaggle.com/datasets/saghar001/air-quality-prediction-case-study</a></li>
</ul>
</li>
<li><strong>شاخص کیفیت هوای روزانه تهران (۲۰۲۲ تا ۲۰۲۶):</strong><ul>
<li><code>Tehran's Air Quality Index</code></li>
<li>آدرس: <a href="https://www.kaggle.com/datasets/aestheticallyeren/tehrans-air-pollution-index" target="_blank" rel="noopener noreferrer">kaggle.com/datasets/aestheticallyeren/tehrans-air-pollution-index</a></li>
</ul>
</li>
<li><strong>بارش ماهانه شهرهای ایران طی بیش از یک قرن (۱۹۰۱ تا ۲۰۲۲):</strong><ul>
<li><code>Rainfall of Iranian cities</code></li>
<li>آدرس: <a href="https://www.kaggle.com/datasets/mohammadrahdanmofrad/average-monthly-precipitation-of-iranian-cities" target="_blank" rel="noopener noreferrer">kaggle.com/datasets/mohammadrahdanmofrad/average-monthly-precipitation-of-iranian-cities</a></li>
</ul>
</li>
<li><strong>عوامل خطر زمین‌لغزش در بیش از ۴۲۹۵ نقطه ایران:</strong><ul>
<li><code>Landslide Risk Assessment Factors</code></li>
<li>آدرس: <a href="https://www.kaggle.com/datasets/mohammadrahdanmofrad/landslide-risk-assessment-factors" target="_blank" rel="noopener noreferrer">kaggle.com/datasets/mohammadrahdanmofrad/landslide-risk-assessment-factors</a></li>
</ul>
</li>
<li><strong>زلزله‌های ایران (۱۹۹۶ تا ۲۰۲۲):</strong><ul>
<li><code>Dataset of Earthquakes in Iran (1996-2022)</code></li>
<li>آدرس: <a href="https://www.kaggle.com/datasets/johntukey/iran-earthquake" target="_blank" rel="noopener noreferrer">kaggle.com/datasets/johntukey/iran-earthquake</a></li>
</ul>
</li>
<li><strong>تراز آب دریاچه ارومیه در یک قرن اخیر:</strong><ul>
<li><code>Urmia Lake Water Level, Last Century</code></li>
<li>آدرس: <a href="https://www.kaggle.com/datasets/mehrdat/urmia-lake-water-level-last-century" target="_blank" rel="noopener noreferrer">kaggle.com/datasets/mehrdat/urmia-lake-water-level-last-century</a></li>
</ul>
</li>
</ol>
<blockquote>
<p><strong>دو روش دانلود فایل از Kaggle:</strong></p>
<ul>
<li><strong>روش ساده (مرورگر):</strong> وارد صفحه دیتاست در Kaggle شوید، روی دکمه <strong>Download</strong> بزنید، فایل <code>.zip</code> را از حالت فشرده خارج کنید و فایل CSV را داخل پوشه <code>data/raw/</code> پروژه بگذارید.</li>
<li><strong>روش خودکار با کیلوکد:</strong> اگر به Kaggle متصل هستید، می‌توانید به کیلوکد بگویید با کتابخانه <code>kagglehub</code> فایل را مستقیم دانلود کرده و در پوشه <code>data/raw/</code> کپی کند.</li>
</ul>
</blockquote>
<hr />
<h3>۰.۵. گام اول عملی با کیلوکد: راه‌اندازی خودکار پروژه و نصب کتابخانه‌ها</h3>
<p>یک پوشه خالی (مثلاً <code>session5_env_ai</code>) در VS Code باز کنید، فایل CSV دانلودشده از Kaggle را در آن قرار دهید (یا آماده بگذارید) و اولین پرامپت را به کیلوکد بدهید:</p>
<blockquote>
<p><strong>پرامپت ۱ (حالت <code>Code</code>):</strong>
«می‌خواهیم یک پروژه حرفه‌ای علم داده روی یک دیتاست محیط زیستی بزرگ از Kaggle اجرا کنیم. لطفاً کارهای زیر را انجام بده:</p>
<ol>
<li>ساختار پوشه‌های <code>data/raw</code>، <code>data/processed</code>، <code>scripts</code>، <code>outputs/figures</code> و <code>outputs/reports</code> را بساز (اگر فایل CSV همین الان در ریشه پوشه است، آن را به <code>data/raw/</code> منتقل کن).</li>
<li>بررسی کن محیط مجازی فعال باشد و مطمئن شو کتابخانه‌های <code>pandas</code>، <code>numpy</code>، <code>scipy</code>، <code>matplotlib</code> و <code>scikit-learn</code> نصب هستند (اگر نصب نیستند نصب کن).</li>
<li>هیچ کدی برای تحلیل هنوز ننویس؛ فقط پس از آماده‌سازی، وضعیت محیط و نام و حجم فایل داخل <code>data/raw/</code> را به من گزارش بده.»</li>
</ol>
</blockquote>
<h3>۰.۶. گام دوم عملی با کیلوکد: کالبدشکافی فایل بزرگ قبل از هر تصمیمی</h3>
<p>هیچ‌وقت قبل از شناخت دقیق ستون‌ها، واحدها و مشکلات فایل بزرگ سراغ تحلیل نروید! حالا حالت کیلوکد را روی <strong><code>Ask</code></strong> (یا <code>Code</code> برای اجرای یک اسکریپت بررسی سریع) بگذارید:</p>
<blockquote>
<p><strong>پرامپت ۲ (حالت <code>Code</code>):</strong>
«فایل CSV داخل <code>data/raw/</code> را با یک اسکریپت کوتاه بررسی کن (دقت کن چون فایل بزرگ است، کل فایل را در ترمینال چاپ نکن!). یک گزارش فارسی و تمیز به من بده شامل:</p>
<ol>
<li>تعداد دقیق سطرها، ستون‌ها و میزان حافظه RAM اشغال‌شده توسط DataFrame.</li>
<li>نام تمام ستون‌ها، نوع داده آن‌ها و ۵ نمونه اول.</li>
<li>بازه زمانی دقیق داده‌ها (اولین و آخرین تاریخ) و گام زمانی (ساعتی، روزانه یا ماهانه).</li>
<li>درصد مقادیر گمشده (<code>Missing Values</code>) و تعداد سطرهای تکراری در هر ستون.</li>
<li>به من پیشنهاد بده بهترین متغیر هدف (<code>Target</code>) برای پیش‌بینی با یادگیری ماشین در این دیتاست کدام ستون است و چرا؟»</li>
</ol>
</blockquote>
<blockquote>
<p><strong>چک‌لیست دانشجو پس از پرامپت ۲:</strong></p>
<ul>
<li>آیا فایل شما واقعاً ده‌ها یا صدها هزار ردیف دارد؟</li>
<li>آیا ستون تاریخ به صورت متنی (<code>object</code>) خوانده شده و نیاز به تبدیل به <code>datetime</code> دارد؟</li>
<li>متغیر هدف پیشنهادی کیلوکد (مثلاً دمای ساعتی/روزانه، رطوبت، بارش یا <span data-math="inline" data-tex="PM_{2.5}">PM_{2.5}</span>) از نظر منطقی برای شما جذاب است؟ اگر متغیر دیگری مدنظرتان است، همین الان تصمیم بگیرید!</li>
</ul>
</blockquote>
<hr />
<h2>فاز ۱: پالایش داده بزرگ و مهندسی ویژگی با Pandas (۲۵ دقیقه)</h2>
<h3>۱.۱. در کار با دیتاست‌های بزرگ، Pandas چه قدرت‌هایی دارد؟</h3>
<p>در جلسه چهارم کارهای ساده با Pandas انجام دادید. اما وقتی با یک فایل <strong>۲۱۰ هزار ردیفی</strong> روبه‌رو می‌شوید، این قابلیت‌های حرفه‌ای Pandas وارد میدان می‌شوند:</p>
<ol>
<li><strong>بهینه‌سازی حافظه (Memory Optimization / Downcasting):</strong> تبدیل ستون‌های اعشاری <code>float64</code> به <code>float32</code> و ستون‌های متنی تکراری به <code>category</code> می‌تواند مصرف حافظه RAM را تا <strong>۵۰٪ کاهش</strong> دهد و سرعت تحلیل و یادگیری ماشین را دوچندان کند.</li>
<li><strong>پاکسازی هوشمند سری‌های زمانی:</strong><ul>
<li>حذف ردیف‌های تکراری و مرتب‌سازی دقیق بر اساس زمان.</li>
<li>شناسایی مقادیر فیزیکی غیرممکن (مثل رطوبت خارج از بازه <span data-math="inline" data-tex="[0, 100]">[0, 100]</span> یا سرعت باد منفی).</li>
<li>پر کردن داده‌های گمشده با <strong>درون‌یابی زمانی (<code>Time Interpolation</code>)</strong> به جای جایگزینی ساده با میانگین کل سال!</li>
</ul>
</li>
<li><strong>تجمیع زمانی (<code>Resampling</code>):</strong> یکی از قدرتمندترین ابزارهای Pandas در داده‌های بزرگ محیط زیستی است. از یک دیتاست <strong>ساعتی ۲۱۰ هزار ردیفی</strong> می‌توانیم با یک دستور، هم تحلیل ساعتی دقیق داشته باشیم و هم یک <strong>دیتاست روزانه</strong> (میانگین، حداقل و حداکثر دما، مجموع بارش روزانه) و یک <strong>دیتاست ماهانه/سالانه</strong> برای بررسی روندهای بلندمدت بسازیم.</li>
<li><strong>مهندسی ویژگی (Feature Engineering):</strong> ساخت اطلاعات جدید از دل داده‌های خام تا مدل یادگیری ماشین بسیار باهوش‌تر شود:<ul>
<li>استخراج <strong>سال، ماه، فصل، ساعت شبانه‌روز و روز هفته</strong> از تاریخ.</li>
<li>ساخت ویژگی‌های <strong>دوره‌ای (Cyclical Features)</strong> با <span data-math="inline" data-tex="\\sin">\\sin</span> و <span data-math="inline" data-tex="\\cos">\\cos</span> برای ساعت و ماه (چون از نظر ریاضی ساعت ۲۳ به ساعت ۰ بسیار نزدیک است، اما عدد ۲۳ از ۰ خیلی دور است!).</li>
<li>ساخت <strong>میانگین متحرک (Rolling Window)</strong> مثلاً ۲۴ ساعته یا ۷ روزه.</li>
<li>ساخت <strong>ویژگی‌های تاخیری (Lag Features)</strong> مثل وضعیت ۱ ساعت قبل و ۲۴ ساعت قبل (<code>lag_1h</code>, <code>lag_24h</code>).</li>
</ul>
</li>
</ol>
<h3>۱.۲. اجرای پالایش و مهندسی ویژگی توسط کیلوکد</h3>
<blockquote>
<p><strong>پرامپت ۳ (حالت <code>Code</code>):</strong>
«حالا اسکریپت <code>scripts/01_clean_and_engineer.py</code> را بنویس و اجرا کن تا فایل بزرگ داخل <code>data/raw/</code> را به شکل حرفه‌ای پالایش کند:</p>
<ol>
<li>ستون زمان را به <code>datetime</code> تبدیل کرده، ردیف‌های تکراری را حذف و بر اساس زمان مرتب کند.</li>
<li>خطاهای فیزیکی غیرممکن (با توجه به نام و ماهیت ستون‌های همین دیتاست) را بررسی و اصلاح کند.</li>
<li>مقادیر گمشده را با روش درون‌یابی زمانی (<code>interpolate(method='time')</code>) پر کند و گزارش دهد چه تغییراتی انجام شد.</li>
<li>داده‌های پرت (Outliers) متغیر هدف اصلی را با روش <code>IQR</code> فقط در یک ستون بولی علامت‌گذاری کند (اما حذف نکند؛ چون رخدادهای حدی محیط زیستی مثل موج گرما یا طوفان بسیار مهم هستند!).</li>
<li>ویژگی‌های مهندسی‌شده بسازد: <code>year</code>، <code>month</code>، <code>season</code>، <code>hour</code> (اگر داده ساعتی است)، ویژگی‌های دوره‌ای <code>sin/cos</code> برای ماه/ساعت، میانگین متحرک (<code>rolling</code>) و ویژگی‌های تاخیری (<code>lag_1</code> و <code>lag_24</code> برای داده ساعتی یا <code>lag_1</code> و <code>lag_7</code> برای داده روزانه) روی متغیر هدف.</li>
<li>حافظه DataFrame را بهینه کند (مثلاً <code>float32</code>) و خروجی اصلی تمیزشده را با فرمت سریع <code>parquet</code> (یا <code>csv</code>) در <code>data/processed/cleaned_data.csv</code> ذخیره کند. علاوه بر آن، اگر داده ساعتی است، یک نسخه خلاصه‌شده روزانه هم با <code>resample('D')</code> در <code>data/processed/daily_summary.csv</code> ذخیره کند.</li>
<li>در پایان، میزان کاهش حافظه RAM و خلاصه کارهای انجام‌شده را چاپ کن.»</li>
</ol>
</blockquote>
<blockquote>
<p><strong>چک‌لیست نظارت علمی روی خروجی ایجنت (فاز ۱):</strong></p>
<ul>
<li>آیا ایجنت واقعاً تعداد ردیف‌های حذف‌شده و پرشده را شفاف گزارش کرد؟</li>
<li>از کیلوکد در حالت <code>Ask</code> بپرسید: <em>«چرا در این فایل از <code>Parquet</code> یا <code>float32</code> استفاده کردیم و چه تفاوتی در سرعت و حجم با فایل خام ایجاد شد؟»</em></li>
<li>مطمئن شوید داده‌های پرت واقعی (مثل شدیدترین روز گرما یا آلودگی) به اشتباه حذف <strong>نشده‌اند</strong>.</li>
</ul>
</blockquote>
<hr />
<h2>فاز ۲: تحلیل‌های آماری پیشرفته با Pandas، SciPy و Scikit-learn (۳۵ دقیقه)</h2>
<p>تا اینجا داده بزرگ ما تمیز و آماده شده است. در این بخش می‌خواهیم ببینیم چطور می‌توان با ترکیب <code>Pandas</code>، <code>SciPy</code> و ابزارهای آماری <code>Scikit-learn</code>، حقایق پنهان داخل صدها هزار ردیف داده را با دقت علمی بیرون کشید.</p>
<h3>۲.۱. مفاهیم آماری پیشرفته‌ای که از ایجنت می‌خواهیم اجرا کند</h3>
<ol>
<li><p><strong>شکل توزیع: چولگی (Skewness) و کشیدگی (Kurtosis)</strong></p>
<ul>
<li>در داده‌های محیط زیستی (مثل بارش، سرعت باد یا آلودگی هوا)، داده‌ها معمولاً متقارن و نرمال نیستند؛ بلکه دارای دنباله بلند (چولگی شدید) هستند. بررسی چولگی به ما می‌گوید کجا باید به جای <strong>میانگین</strong> به <strong>میانه (Median)</strong> اعتماد کنیم.</li>
</ul>
</li>
<li><p><strong>همبستگی پیرسون (<span data-math="inline" data-tex="r">r</span>) در برابر اسپیرمن (<span data-math="inline" data-tex="\\rho">\\rho</span>)</strong></p>
<ul>
<li><strong>پیرسون (<span data-math="inline" data-tex="r">r</span>):</strong> فقط روابط خطی مستقیم را می‌سنجد و به داده‌های پرت حساس است.</li>
<li><strong>اسپیرمن (<span data-math="inline" data-tex="\\rho">\\rho</span>):</strong> بر اساس رتبه‌ها کار می‌کند و روابط <strong>غیرخطی یکنواخت</strong> را هم کشف می‌کند. مقایسه این دو عدد نشان می‌دهد کدام پدیده‌های محیط زیستی رابطه غیرخطی دارند.</li>
</ul>
</li>
<li><p><strong>آزمون‌های فرض آماری (Hypothesis Testing با SciPy)</strong></p>
<ul>
<li>صرفاً دیدن تفاوت دو عدد در جدول کافی نیست؛ باید ثابت کنیم تفاوت <strong>از نظر آماری معنادار</strong> است و ناشی از شانس نیست!</li>
<li><strong>آزمون کروسکال-والیس (Kruskal-Wallis):</strong> بررسی اینکه آیا تفاوت متغیر هدف بین ۴ فصل سال معنادار است یا نه.</li>
<li><strong>آزمون تغییر اقلیم / مقایسه دو دهه (Mann-Whitney U یا Welch's t-test):</strong> مثلاً در دیتاست ۲۵ ساله قزوین، مقایسه دمای دهه اول (<code>2000–2009</code>) با سال‌های اخیر (<code>2015–2024</code>)! اگر <span data-math="inline" data-tex="p\\text{-value} &lt; 0.05">p\\text{-value} &lt; 0.05</span> باشد، فرض صفر (<span data-math="inline" data-tex="H_0">H_0</span> مبنی بر نبود تفاوت) رد می‌شود و شواهد آماری تغییر اقلیم در داده ثابت می‌شود.</li>
</ul>
</li>
<li><p><strong>ابزارهای آماری و کشف الگو در <code>Scikit-learn</code> (فراتر از مدل‌های پیش‌بینی!)</strong>
بسیاری فکر می‌کنند <code>Scikit-learn</code> فقط برای پیش‌بینی است، اما ابزارهای آماری فوق‌العاده‌ای دارد:</p>
<ul>
<li><p><strong>استانداردسازی (<code>StandardScaler</code>):</strong> تبدیل تمام ستون‌ها به نمره استاندارد <span data-math="inline" data-tex="Z">Z</span> با میانگین <span data-math="inline" data-tex="0">0</span> و انحراف معیار <span data-math="inline" data-tex="1">1</span> تا واحدهای مختلف (فشار هوا با عدد <span data-math="inline" data-tex="1013">1013</span> و سرعت باد با عدد <span data-math="inline" data-tex="3">3</span>) با هم قابل مقایسه شوند:</p>
<div data-math="block" data-tex="z = \\frac{x - \\mu}{\\sigma}">z = \\frac{x - \\mu}{\\sigma}</div>
</li>
<li><p><strong>تحلیل مؤلفه‌های اصلی (<code>PCA</code>):</strong> فشرده‌سازی چندین متغیر محیط زیستی به ۲ مؤلفه اصلی تا ببینیم چند درصد از کل واریانس (اطلاعات) دیتاست توسط دو عامل کلیدی توضیح داده می‌شود.</p>
</li>
<li><p><strong>کشف ناهنجاری چندمتغیره (<code>IsolationForest</code>):</strong> برخلاف روش تک‌ستونی IQR، این الگوریتم <strong>همه متغیرها را همزمان</strong> بررسی می‌کند و روزها یا ساعات واقعاً غیرعادی و بحرانی (Extreme Weather Events) را کشف می‌کند.</p>
</li>
<li><p><strong>خوشه‌بندی خودکار (<code>KMeans</code>):</strong> دسته‌بندی خودکار تمام روزهای ۲۵ سال گذشته به چند «رژیم آب‌وهوایی» (مثلاً رژیم سرد و مرطوب، رژیم گرم و خشک، رژیم بادی و طوفانی) بدون اینکه قبلاً برچسبی به کامپیوتر داده باشیم!</p>
</li>
</ul>
</li>
</ol>
<h3>۲.۲. اجرای تحلیل‌های آماری پیشرفته با کیلوکد</h3>
<blockquote>
<p><strong>پرامپت ۴ (حالت <code>Code</code>):</strong>
«اسکریپت <code>scripts/02_advanced_stats.py</code> را بنویس و اجرا کن تا روی داده‌های تمیزشده داخل <code>data/processed/</code> تحلیل‌های آماری پیشرفته زیر را انجام دهد و گزارش کامل و خوانا (به همراه تفسیر کوتاه هر عدد) هم در ترمینال چاپ کند و هم در <code>outputs/reports/advanced_stats_report.md</code> ذخیره کند:</p>
<ol>
<li>جدول شاخص‌های توزیع (میانگین، میانه، انحراف معیار، صدک ۵ و ۹۵، چولگی و کشیدگی) برای متغیرهای عددی اصلی.</li>
<li>مقایسه همبستگی <code>Pearson</code> و <code>Spearman</code> بین تمام متغیرها و متغیر هدف، و مشخص کردن اینکه در کدام متغیرها اختلاف این دو همبستگی زیاد است (نشانه رابطه غیرخطی).</li>
<li>اجرای دو آزمون فرض آماری با <code>scipy.stats</code>:<ul>
<li>آزمون <code>Kruskal-Wallis</code> برای بررسی معناداری تفاوت متغیر هدف بین ۴ فصل سال.</li>
<li>مقایسه آماری نیمه اول بازه زمانی دیتاست با نیمه دوم آن (مثلاً سال‌های قدیم در برابر سال‌های اخیر با <code>Mann-Whitney U</code> یا <code>Welch's t-test</code>) برای بررسی وجود روند تغییر اقلیم یا تغییر شرایط محیط زیستی.</li>
</ul>
</li>
<li>با استفاده از <code>scikit-learn</code> روی داده‌های استانداردشده (<code>StandardScaler</code>):<ul>
<li>اجرای <code>PCA</code> و گزارش درصد واریانس توضیح‌داده‌شده توسط ۲ مؤلفه اول.</li>
<li>اجرای <code>IsolationForest</code> (روی داده‌های روزانه یا نمونه مناسب تا سریع اجرا شود) برای کشف ۲٪ روزهای بحرانی و غیرعادی چندمتغیره، و لیست کردن ۵ تاریخ بحرانی برتر.</li>
<li>اجرای <code>KMeans</code> (با <span data-math="inline" data-tex="k=4">k=4</span>) برای کشف ۴ رژیم محیط زیستی و چاپ میانگین ویژگی‌ها در هر خوشه.</li>
</ul>
</li>
<li>ستون‌های نتیجه ناهنجاری و خوشه را به دیتاست روزانه (<code>data/processed/daily_summary.csv</code>) اضافه و ذخیره کن تا در مرحله بعد رسمشان کنیم.»</li>
</ol>
</blockquote>
<blockquote>
<p><strong>چک‌لیست نظارت علمی روی خروجی ایجنت (فاز ۲):</strong></p>
<ul>
<li>فایل <code>outputs/reports/advanced_stats_report.md</code> را باز کنید و بخوانید!</li>
<li>آیا مقدار <span data-math="inline" data-tex="p\\text{-value}">p\\text{-value}</span> در آزمون مقایسه سال‌های قدیم و جدید زیر <span data-math="inline" data-tex="0.05">0.05</span> است؟ (در دیتاست قزوین ببینید میانگین دما در دهه اخیر چقدر نسبت به اوایل دهه ۲۰۰۰ بالا رفته است!)</li>
<li>به جدول میانگین خوشه‌های <code>KMeans</code> نگاه کنید و با حالت <code>Ask</code> از کیلوکد بپرسید: <em>«بر اساس این جدول، برای هر کدام از ۴ خوشه کشف‌شده یک اسم علمی و توصیفی محیط زیستی پیشنهاد بده.»</em></li>
</ul>
</blockquote>
<hr />
<h2>فاز ۳: گالری نمودارها و سفارشی‌سازی حرفه‌ای با Matplotlib (۴۵ دقیقه)</h2>
<p>در این بخش می‌خواهیم به دانشجوها نشان دهیم که <code>Matplotlib</code> وقتی به شکل حرفه‌ای هدایت شود، فقط یک ابزار کشیدن خط ساده نیست؛ بلکه یک <strong>استودیوی گرافیک علمی کامل</strong> است که می‌تواند هم داده‌های ۲۰۰ هزار ردیفی را بدون شلوغی نمایش دهد و هم داشبوردهای در حد مقالات بین‌المللی تولید کند.</p>
<h3>۳.۱. چرا نباید از نمودارهای پیش‌فرض و خام استفاده کنیم؟</h3>
<p>اگر فقط به ایجنت بگویید «یک نمودار بکش»، معمولاً یک نمودار ساده، شلوغ و با استایل قدیمی می‌کشد. اما وقتی شما به عنوان کارگردان داده، <strong>اصول طراحی و سفارشی‌سازی Matplotlib</strong> را در پرامپت مشخص کنید، نتیجه زمین تا آسمان فرق می‌کند:</p>
<ul>
<li><strong>استفاده از API شی‌گرا (<code>fig, ax = plt.subplots(...)</code>):</strong> کنترل دقیق روی تک‌تک اجزای نمودار.</li>
<li><strong>مناسب برای داده بزرگ (Big Data Visualization):</strong> روی ۲۱۰ هزار نقطه اگر <code>scatter</code> ساده بکشید، یک لکه سیاه ناخوانا می‌شود! برای داده‌های بزرگ باید از <strong>نمودار چگالی شش‌ضلعی (<code>hexbin</code>)</strong> یا <strong>شفافیت کنترل‌شده (<code>alpha</code>)</strong> همراه با خطوط روند تجمیعی استفاده کرد.</li>
<li><strong>حذف شلوغی بصری (Decluttering):</strong> حذف خطوط کادر بالا و راست (<code>Spines</code>)، شبکه (<code>Grid</code>) کمرنگ و خط‌چین، و فاصله‌گذاری خودکار (<code>constrained_layout=True</code>).</li>
<li><strong>داستان‌سرایی روی نمودار (<code>Annotations</code> و <code>Spans</code>):</strong> مشخص کردن آستانه‌های بحرانی (مثلاً دمای بالای <span data-math="inline" data-tex="40^\\circ\\text{C}">40^\\circ\\text{C}</span> یا زیر صفر) با نواحی رنگی ملایم و اشاره با فلش به رکوردهای تاریخی.</li>
<li><strong>پالت‌های رنگی علمی و استاندارد:</strong> استفاده از پالت‌هایی مثل <code>viridis</code>، <code>plasma</code>، <code>coolwarm</code> یا <code>RdBu_r</code> که هم زیبا هستند و هم برای افراد دارای کوررنگی خوانا هستند.</li>
</ul>
<h3>۳.۲. هفت نوع نمودار کاملاً متنوع که از کیلوکد می‌خواهیم بسازد</h3>
<ol>
<li><strong>سری زمانی بلندمدت چندلایه (<code>plot</code> + <code>fill_between</code> + <code>annotate</code>):</strong> نمایش روند کل بازه زمانی (مثلاً ۲۵ سال) با نوار حداقل/حداکثر، خط روند نرم‌شده (میانگین متحرک ۳۶۵ روزه) و فلش اشاره به گرم‌ترین و سردترین رکورد تاریخ دیتاست.</li>
<li><strong>نمودار دو محوره (<code>twinx</code>):</strong> مقایسه همزمان دو متغیر با واحدهای متفاوت در طول ۱۲ ماه سال (مثلاً میانگین دما به صورت خطی و میانگین بارش یا رطوبت به صورت میله‌ای).</li>
<li><strong>ترکیب Violin Plot و Boxplot فصلی:</strong> مقایسه کامل شکل توزیع، میانه و چارک‌ها در ۴ فصل سال.</li>
<li><strong>هیت‌مپ دوگانه (ماتریس همبستگی با اعداد داخل سلول + هیت‌مپ ساعتی-ماهانه!):</strong> در داده‌های بزرگ ساعتی، رسم یک <strong>هیت‌مپ ۲۴ ساعت در ۱۲ ماه</strong> (<code>imshow</code>) الگوی شبانه‌روزی و فصلی اقلیم شهر را به شکلی خارق‌العاده نشان می‌دهد!</li>
<li><strong>نمودار چگالی Hexbin مخصوص داده‌های بزرگ (<code>ax.hexbin</code>):</strong> نمایش توزیع همزمان ۲۰۰ هزار رکورد (مثلاً رابطه دما و رطوبت) بدون تداخل نقاط، همراه با مقیاس رنگی لگاریتمی و <code>colorbar</code>.</li>
<li><strong>نمودار پراکندگی ۴ بعدی + ناهنجاری‌ها (<code>scatter</code> چندمتغیره):</strong> نمایش همزمان ۴ ویژگی (محور <span data-math="inline" data-tex="X">X</span>، محور <span data-math="inline" data-tex="Y">Y</span>، رنگ نقطه و اندازه نقطه) به همراه دورخط قرمز برای روزهای بحرانی کشف‌شده توسط <code>IsolationForest</code>.</li>
<li><strong>داشبورد مدیریتی چندپنله (<code>GridSpec</code>):</strong> ترکیب ۴ نمودار مکمل (روند سالانه، هیستوگرام مقایسه دو دهه قدیم و جدید، خوشه‌های <code>KMeans</code> و فضای <code>PCA</code>) در یک پوستر گزارش واحد با کیفیت <code>300 DPI</code>.</li>
</ol>
<h3>۳.۳. تولید گالری نمودارها با کیلوکد</h3>
<blockquote>
<p><strong>پرامپت ۵ (حالت <code>Code</code>):</strong>
«اسکریپت <code>scripts/03_visualizations.py</code> را <strong>فقط با استفاده از <code>matplotlib</code></strong> (به روش شی‌گرا <code>fig, ax</code> و بدون استفاده از <code>seaborn</code> یا <code>plotly</code>) بنویس و اجرا کن تا گالری زیر را از داده‌های تمیزشده تولید کرده و همه را با کیفیت <code>dpi=300</code> و طراحی در سطح مقالات علمی (حذف کادر بالا و راست، گرید ملایم، پالت رنگی شیک، برچسب محورها همراه با واحد دقیق، و <code>constrained_layout=True</code>) در <code>outputs/figures/</code> ذخیره کند:</p>
<ol>
<li><code>01_longterm_trend_records.png</code>: روند بلندمدت متغیر هدف با باند نوسان (<code>fill_between</code>)، خط میانگین متحرک بلندمدت، ناحیه هشدار حدی (<code>axhspan</code>) و فلش‌های <code>annotate</code> روی رکورد بیشینه و کمینه.</li>
<li><code>02_dual_axis_monthly.png</code>: نمودار دو محوره (<code>twinx</code>) میانگین ماهانه متغیر هدف و یک متغیر مهم دیگر با ترکیب <code>Legend</code> دو محور.</li>
<li><code>03_seasonal_violin_box.png</code>: ترکیب <code>violinplot</code> و <code>boxplot</code> برای مقایسه توزیع در ۴ فصل سال.</li>
<li><code>04_correlation_and_calendar_heatmap.png</code>: یک تصویر دوپنلی با <code>imshow</code>: پنل چپ ماتریس همبستگی Spearman همراه با چاپ عدد داخل هر سلول (پالت <code>RdBu_r</code>) و پنل راست (در صورت ساعتی بودن داده) هیت‌مپ «ماه × ساعت شبانه‌روز» (یا «سال × ماه»).</li>
<li><code>05_bigdata_hexbin.png</code>: نمودار <code>hexbin</code> روی تمام ردیف‌های دیتاست بزرگ (رابطه دو متغیر کلیدی مثل دما و رطوبت) با مقیاس رنگی لگاریتمی (<code>bins='log'</code>) و <code>colorbar</code>.</li>
<li><code>06_4d_scatter_anomalies.png</code>: نمودار پراکندگی ۴ بُعدی روی داده‌های روزانه (محور X، محور Y، رنگ و اندازه بر اساس ۴ ویژگی مختلف) همراه با برجسته‌سازی روزهای ناهنجار کشف‌شده توسط <code>IsolationForest</code>.</li>
<li><code>07_executive_dashboard.png</code>: یک داشبورد جامع ۲ در ۲ با <code>GridSpec</code> شامل: روند کلی، مقایسه هیستوگرام سال‌های قدیم در برابر سال‌های اخیر (تغییر اقلیم)، خوشه‌های <code>KMeans</code> و نمایش دو مؤلفه اول <code>PCA</code>.»</li>
</ol>
</blockquote>
<h3>۳.۴. تمرین تعاملی سفارشی‌سازی Matplotlib با کیلوکد (۱۰ دقیقه)</h3>
<p>حالا فایل‌های عکس داخل <code>outputs/figures/</code> را مستقیم در VS Code باز کنید و ببینید ایجنت چه ساخته است! هدف این تمرین آن است که ببینید چطور بدون نوشتن یک خط کد، صرفاً با <strong>بازخورد بصری به ایجنت</strong> می‌توانید نمودارها را به سلیقه خودتان سفارشی کنید. یکی از پرامپت‌های زیر را امتحان کنید:</p>
<blockquote>
<p><strong>پرامپت ۶-الف (تم تاریک و مدرن — حالت <code>Code</code>):</strong>
«نمودار <code>01_longterm_trend_records.png</code> را بازطراحی کن و با نام <code>01_longterm_dark_edition.png</code> ذخیره کن: تم پس‌زمینه آن را به Dark Mode حرفه‌ای (<code>#0F172A</code>) تغییر بده، از رنگ‌های نئونی ملایم (فیروزه‌ای و نارنجی گرم) استفاده کن، زیرعنوان توضیحی (Subtitle) با آمار کلیدی زیر عنوان اصلی اضافه کن و در گوشه پایین راست منبع داده (<code>Source: Kaggle Dataset</code>) را بنویس.»</p>
</blockquote>
<blockquote>
<p><strong>پرامپت ۶-ب (اصلاح اشکال بصری — حالت <code>Code</code>):</strong>
«در نمودار <code>07_executive_dashboard.png</code> برچسب‌های محور تاریخ کمی به هم چسبیده‌اند و عنوان پنل‌ها کوچک است. لطفاً فونت عنوان‌ها را بزرگ‌تر کن، تاریخ‌ها را با زاویه ۳۵ درجه بچرخان، یک خط روند رگرسیونی خطی روی پنل اول اضافه کن و دوباره ذخیره کن.»</p>
</blockquote>
<p><em>(نکته برای فارسی‌نویسی: اگر خواستید عناوین نمودارها فارسی باشد، کافی است به کیلوکد بگویید: «پکیج‌های <code>arabic-reshaper</code> و <code>python-bidi</code> را نصب کن و یک تابع کمکی بساز تا تمام عناوین و برچسب‌های نمودار <code>07_executive_dashboard.png</code> را به فارسی استاندارد و با فونت مناسب بازنویسی و ذخیره کنی.»)</em></p>
<hr />
<h2>فاز ۴: ساخت و ارزیابی اولین مدل یادگیری ماشین با Scikit-learn (۴۵ دقیقه)</h2>
<p>حالا می‌رسیم به نقطه اوج کارگاه! می‌خواهیم روی <strong>همان دیتاست بزرگی</strong> که از اول کلاس دانلود، پالایش، تحلیل آماری و مصورسازی کردیم، یک مدل <strong>یادگیری ماشین (Machine Learning)</strong> واقعی بسازیم تا آینده را پیش‌بینی کند.</p>
<h3>۴.۱. اصول پایه‌ای یادگیری ماشین که هر کارگردان داده باید بداند</h3>
<ol>
<li><p><strong>یادگیری با نظارت (Supervised Learning):</strong>
ما جدول داده‌های تاریخی را به دو بخش تقسیم می‌کنیم:</p>
<ul>
<li><strong>ویژگی‌ها یا ورودی‌ها (<span data-math="inline" data-tex="X">X</span>):</strong> اطلاعاتی که قبل از پیش‌بینی در اختیار داریم (مثل شرایط هواشناسی، فصل، ساعت، و مقادیر دیروز/ساعت قبل).</li>
<li><strong>متغیر هدف (<span data-math="inline" data-tex="y">y</span>):</strong> عددی که می‌خواهیم مدل پیش‌بینی کند (مثلاً دمای فردا/ساعت بعد، یا غلظت آلاینده <span data-math="inline" data-tex="PM_{2.5}">PM_{2.5}</span>).
چون خروجی یک عدد پیوسته است، مسئله ما از نوع <strong>رگرسیون (Regression)</strong> است.</li>
</ul>
</li>
<li><p><strong>بزرگ‌ترین تله مبتدی‌ها: نشت داده (Data Leakage)!</strong></p>
<ul>
<li>اگر بخواهید «دمای امروز» را پیش‌بینی کنید و ستون «دمای حس‌شده امروز (<code>feels_like</code>)» یا «میانگین متحرکی که دمای امروز داخلش هست» را در <span data-math="inline" data-tex="X">X</span> بگذارید، مدل شما نمره <span data-math="inline" data-tex="99\\%">99\\%</span> می‌گیرد اما <strong>تقلب کرده است</strong>! چون در دنیای واقعی هنگام پیش‌بینی فردا، آن اطلاعات را ندارید.</li>
<li><strong>وظیفه شما در کار با ایجنت:</strong> همیشه دقیق چک کنید کیلوکد چه ستون‌هایی را داخل <span data-math="inline" data-tex="X">X</span> گذاشته است و اجازه نشت داده ندهید!</li>
</ul>
</li>
<li><p><strong>تقسیم زمانی داده (<code>Temporal Train / Test Split</code>):</strong></p>
<ul>
<li>هیچ‌وقت مدل را با همان داده‌ای که یاد گرفته امتحان نمی‌گیریم!</li>
<li>در داده‌های محیط زیستی و سری زمانی، تقسیم را <strong>به ترتیب زمان</strong> (<code>shuffle=False</code>) انجام می‌دهیم: مثلاً <strong>۸۰٪ اول تاریخ (سال‌های <code>2000–2019</code>)</strong> برای آموزش مدل (<code>Train Set</code>) و <strong>۲۰٪ آخر (سال‌های <code>2020–2024</code>)</strong> که مدل هرگز ندیده، برای امتحان واقعی (<code>Test Set</code>).</li>
</ul>
</li>
<li><p><strong>خط لوله استاندارد (<code>Pipeline</code>):</strong></p>
<ul>
<li>استانداردسازی داده‌ها (<code>StandardScaler</code>) باید داخل <code>Pipeline</code> باشد تا میانگین و انحراف معیار <strong>فقط</strong> از داده‌های <code>Train</code> محاسبه شود و اطلاعات آینده به گذشته نشت نکند.</li>
</ul>
</li>
<li><p><strong>مقایسه دو خانواده الگوریتم:</strong></p>
<ul>
<li><p><strong>رگرسیون خطی (<code>LinearRegression</code>):</strong> ساده، بسیار سریع و قابل تفسیر؛ یک خط/صفحه صاف از میان داده‌ها عبور می‌دهد:</p>
<div data-math="block" data-tex="\\hat{y} = w_1 x_1 + w_2 x_2 + \\dots + w_k x_k + b">\\hat{y} = w_1 x_1 + w_2 x_2 + \\dots + w_k x_k + b</div>
</li>
<li><p><strong>جنگل تصادفی (<code>RandomForestRegressor</code>):</strong> مجموعه‌ای از ده‌ها درخت تصمیم هوشمند که می‌توانند روابط پیچیده و <strong>غیرخطی</strong> طبیعت را کشف کنند (در داده‌های بزرگ از <code>n_jobs=-1</code> استفاده می‌کنیم تا همه هسته‌های CPU همزمان کار کنند).</p>
</li>
</ul>
</li>
<li><p><strong>چطور بفهمیم مدل ما دقیق است؟ (سنجه‌های ارزیابی)</strong></p>
<ul>
<li><p><strong>خطای مطلق میانگین (<span data-math="inline" data-tex="MAE">MAE</span>):</strong> به طور متوسط پیش‌بینی مدل چقدر با واقعیت اختلاف دارد؟ (درک آن بسیار ساده است چون هم‌واحد با <span data-math="inline" data-tex="y">y</span> است):</p>
<div data-math="block" data-tex="MAE = \\frac{1}{n} \\sum_{i=1}^{n} |y_i - \\hat{y}_i|">MAE = \\frac{1}{n} \\sum_{i=1}^{n} |y_i - \\hat{y}_i|</div>
</li>
<li><p><strong>جذر میانگین مربعات خطا (<span data-math="inline" data-tex="RMSE">RMSE</span>):</strong> خطاهای بزرگ و فاحش را شدیدتر جریمه می‌کند:</p>
<div data-math="block" data-tex="RMSE = \\sqrt{\\frac{1}{n} \\sum_{i=1}^{n} (y_i - \\hat{y}_i)^2}">RMSE = \\sqrt{\\frac{1}{n} \\sum_{i=1}^{n} (y_i - \\hat{y}_i)^2}</div>
</li>
<li><p><strong>ضریب تعیین (<span data-math="inline" data-tex="R^2">R^2</span>):</strong> نشان می‌دهد مدل چند درصد از رفتار متغیر هدف را توانسته یاد بگیرد (<span data-math="inline" data-tex="1">1</span> یعنی بی‌نقص، <span data-math="inline" data-tex="0">0</span> یعنی مدل هیچ بهتر از حدس زدن یک عدد ثابت نیست):</p>
<div data-math="block" data-tex="R^2 = 1 - \\frac{\\sum_{i=1}^{n} (y_i - \\hat{y}_i)^2}{\\sum_{i=1}^{n} (y_i - \\bar{y})^2}">R^2 = 1 - \\frac{\\sum_{i=1}^{n} (y_i - \\hat{y}_i)^2}{\\sum_{i=1}^{n} (y_i - \\bar{y})^2}</div>
</li>
</ul>
</li>
</ol>
<h3>۴.۲. طراحی نقشه مدل با حالت <code>Architect</code> قبل از اجرا (حرکت حرفه‌ای!)</h3>
<p>قبل از اینکه کیلوکد کد یادگیری ماشین را بنویسد، مثل یک تیم مهندسی حرفه‌ای، اول در حالت <strong><code>Ask</code></strong> یا <strong><code>Architect</code></strong> از او برنامه و لیست ویژگی‌ها را می‌خواهیم تا جلوی نشت داده را بگیریم:</p>
<blockquote>
<p><strong>پرامپت ۷ (حالت <code>Ask</code> یا <code>Architect</code>):</strong>
«می‌خواهیم روی دیتاست تمیزشده داخل <code>data/processed/</code> یک مدل یادگیری ماشین ساده با <code>scikit-learn</code> برای پیش‌بینی متغیر هدف اصلی (مثلاً پیش‌بینی مقدار روز بعد یا ساعت بعد) بسازیم. قبل از نوشتن کد، به من پیشنهاد بده:</p>
<ol>
<li>دقیقاً چه ستون‌هایی در <span data-math="inline" data-tex="X">X</span> باشند و کدام ستون‌ها به دلیل خطر <strong>نشت داده (Data Leakage)</strong> حتماً باید حذف شوند؟</li>
<li>با توجه به حجم دیتاست ما، بهتر است مدل را روی کل داده‌های ساعتی آموزش دهیم یا روی نسخه روزانه (<code>daily_summary.csv</code>) تا هم دقیق باشد و هم در کمتر از یک دقیقه اجرا شود؟»</li>
</ol>
</blockquote>
<h3>۴.۳. ساخت، مقایسه و مصورسازی مدل یادگیری ماشین با کیلوکد</h3>
<p>پس از تایید لیست ویژگی‌ها (مطمئن شدن از نبود نشت داده)، این پرامپت را در حالت <strong><code>Code</code></strong> اجرا می‌کنیم:</p>
<blockquote>
<p><strong>پرامپت ۸ (حالت <code>Code</code>):</strong>
«عالی است! حالا بر اساس همان طرح بدون نشت داده، اسکریپت <code>scripts/04_ml_prediction.py</code> را بنویس و اجرا کن تا کارهای زیر را با <code>scikit-learn</code> و <code>matplotlib</code> انجام دهد:</p>
<ol>
<li>داده‌ها را به ترتیب زمان (<code>shuffle=False</code>) به ۸۰٪ آموزش (<code>Train</code>) و ۲۰٪ آزمون (<code>Test</code>) تقسیم کند و بازه تاریخی دقیق هر دو مجموعه را چاپ کند.</li>
<li>یک مدل خط پایه بسیار ساده (Baseline مثل پیش‌بینی مقدار روز/ساعت قبل بدون مدل پیچیده) به همراه دو مدل یادگیری ماشین آموزش دهد:<ul>
<li>مدل ۱: <code>LinearRegression</code> داخل یک <code>Pipeline</code> همراه با <code>StandardScaler</code>.</li>
<li>مدل ۲: <code>RandomForestRegressor</code> (با پارامترهای منطقی مثل <code>n_estimators=150</code>, <code>max_depth=12</code>, <code>n_jobs=-1</code>, <code>random_state=42</code> برای سرعت و جلوگیری از بیش‌برازش).</li>
</ul>
</li>
<li>عملکرد هر سه روش را روی داده‌های آزمون (<code>Test</code>) با معیارهای <code>MAE</code>، <code>RMSE</code> و <code>R2</code> مقایسه کرده، جدول مقایسه را هم در ترمینال چاپ کند و هم در <code>outputs/reports/ml_metrics.md</code> ذخیره کند.</li>
<li>یک تصویر ارزیابی ۴ پنلی حرفه‌ای با <code>matplotlib</code> در <code>outputs/figures/08_ml_evaluation.png</code> (<code>dpi=300</code>) بسازد شامل:<ul>
<li>پنل A: مقایسه سری زمانی مقدار واقعی و پیش‌بینی مدل برتر روی بخشی از دوره آزمون (مثلاً ۹۰ روز آخر).</li>
<li>پنل B: نمودار پراکندگی واقعی در برابر پیش‌بینی همراه با خط ایده‌آل <span data-math="inline" data-tex="y = x">y = x</span> و نمایش <span data-math="inline" data-tex="R^2">R^2</span> و <span data-math="inline" data-tex="MAE">MAE</span> در کادر.</li>
<li>پنل C: نمودار <strong>باقیمانده‌ها (Residuals: <span data-math="inline" data-tex="y - \\hat{y}">y - \\hat{y}</span>)</strong> برای بررسی اینکه آیا خطاهای مدل تصادفی هستند یا سوگیری (Bias) دارند.</li>
<li>پنل D: نمودار میله‌ای افقی <strong>اهمیت ویژگی‌ها (Feature Importance)</strong> از مدل <code>RandomForest</code>.</li>
</ul>
</li>
<li>در پایان، ۲ سناریوی فرضی (What-If) واقع‌گرایانه (مثلاً یک روز سرد زمستانی در برابر یک روز گرم تابستانی) تعریف کند و پیش‌بینی مدل برتر را برای هر دو چاپ کند.»</li>
</ol>
</blockquote>
<h3>۴.۴. تفسیر هوشمندانه نتایج با کمک ایجنت (مهارت تحلیلگر داده)</h3>
<p>پس از اجرای کد توسط کیلوکد، نمودار <code>08_ml_evaluation.png</code> و جدول <code>ml_metrics.md</code> را بررسی کنید و از کیلوکد در حالت <strong><code>Ask</code></strong> بخواهید مثل یک مشاور علم داده نتایج را نقد کند:</p>
<blockquote>
<p><strong>پرامپت ۹ (حالت <code>Ask</code>):</strong>
«نتایج فایل <code>outputs/reports/ml_metrics.md</code> و اهمیت ویژگی‌ها را تحلیل کن و به زبان ساده به من بگو:</p>
<ol>
<li>آیا مدل‌های یادگیری ماشین ما واقعاً بهتر از مدل خط پایه (Baseline) عمل کردند؟</li>
<li>آیا بین <code>LinearRegression</code> و <code>RandomForest</code> تفاوت معناداری بود؟ این تفاوت چه چیزی درباره خطی یا غیرخطی بودن پدیده محیط زیستی ما می‌گوید؟</li>
<li>مهم‌ترین عامل در پیش‌بینی چه بود و اگر بخواهیم دقت مدل را در آینده بیشتر کنیم، چه ویژگی‌ها یا داده‌های جدیدی باید اضافه کنیم؟»</li>
</ol>
</blockquote>
<hr />
<h2>فاز ۵: پروژه شخصی دانشجو و چالش‌های امتیازی با ایجنت (۱۵ دقیقه)</h2>
<h3>۵.۱. چک‌لیست تحویل پروژه شخصی (روی دیتاست Kaggle انتخابی خودتان)</h3>
<p>هر دانشجو باید کل این مسیر را <strong>بدون کدنویسی دستی و صرفاً با هدایت هوشمندانه کیلوکد</strong> روی دیتاست محیط زیستی انتخابی خودش از Kaggle اجرا کرده و یک گزارش نهایی تمیز تحویل دهد:</p>
<ul>
<li><strong>گام ۱ (داده بزرگ):</strong> دانلود دیتاست محیط زیستی ایران از Kaggle و دریافت گزارش شناخت اولیه با کیلوکد.</li>
<li><strong>گام ۲ (Pandas):</strong> تولید دیتاست پالایش‌شده و مهندسی‌شده (همراه با مدیریت داده‌های گمشده، ثبت داده‌های پرت و ساخت ویژگی‌های زمانی/تاخیری).</li>
<li><strong>گام ۳ (آمار پیشرفته):</strong> دریافت گزارش <code>advanced_stats_report.md</code> شامل چولگی، مقایسه پیرسون/اسپیرمن، حداقل یک آزمون فرض آماری (<code>SciPy</code>)، و کشف ناهنجاری یا خوشه‌بندی (<code>Scikit-learn</code>).</li>
<li><strong>گام ۴ (Matplotlib):</strong> ساخت حداقل <strong>۵ نوع نمودار کاملاً متفاوت</strong> + <strong>۱ داشبورد چندپنله</strong> با کیفیت <code>300 DPI</code> و حداقل یک بار سفارشی‌سازی تعاملی (مثل تغییر تم، فونت یا افزودن حاشیه‌نویسی).</li>
<li><strong>گام ۵ (Scikit-learn ML):</strong> ساخت و مقایسه <code>Baseline</code>، <code>LinearRegression</code> و <code>RandomForestRegressor</code> بدون نشت داده، و تولید نمودار ارزیابی ۴ پنلی.</li>
</ul>
<h3>۵.۲. سه چالش امتیازی برای تمرین قدرت کامل ایجنت (اختیاری / خودآموز)</h3>
<p>اگر پروژه اصلی را تمام کردید، یکی از چالش‌های زیر را صرفاً با یک پرامپت دقیق به کیلوکد بدهید و نتیجه‌اش را ببینید:</p>
<ol>
<li><strong>چالش مدل سوم:</strong> از کیلوکد بخواهید یک مدل پیشرفته‌تر مثل <code>HistGradientBoostingRegressor</code> (از خود <code>Scikit-learn</code> که برای دیتاست‌های بزرگ بسیار سریع است!) اضافه کند و ببیند آیا خطای <span data-math="inline" data-tex="MAE">MAE</span> باز هم کمتر می‌شود؟</li>
<li><strong>چالش مسئله دسته‌بندی (Classification):</strong> به جای پیش‌بینی عدد دقیق (مثلاً دمای فردا یا <span data-math="inline" data-tex="PM_{2.5}">PM_{2.5}</span>)، از کیلوکد بخواهید مسئله را به دسته‌بندی تبدیل کند (مثلاً پیش‌بینی «آیا فردا باران می‌بارد یا نه؟» یا «آیا هوای فردا ناسالم است یا سالم؟») و <strong>ماتریس درهم‌ریختگی (Confusion Matrix)</strong> را با <code>Matplotlib</code> رسم کند.</li>
<li><strong>چالش گزارش مدیریتی خودکار:</strong> از کیلوکد بخواهید تمام یافته‌های آماری، جدول‌های عملکرد مدل و لینک تصاویر نمودارها را در یک فایل <code>FINAL_REPORT.md</code> جمع‌آوری کند تا یک گزارش پژوهشی آماده ارائه داشته باشید!</li>
</ol>
<hr />
<h2>راهنمای سریع عیب‌یابی با حالت <code>Debug</code> در کیلوکد</h2>
<p>وقتی بدون کدنویسی دستی با دیتاست‌های بزرگ و واقعی کار می‌کنید، برخورد با خطا کاملاً طبیعی است! به جای نگرانی، حالت کیلوکد را به <strong><code>Debug</code></strong> تغییر دهید و یکی از پرامپت‌های زیر را بدهید:</p>
<table>
<thead>
<tr>
<th>مشکلی که می‌بینید</th>
<th>پرامپت سریع برای حالت <code>Debug</code> در کیلوکد</th>
</tr>
</thead>
<tbody><tr>
<td><strong>کد خیلی کند اجرا می‌شود یا RAM پر می‌شود</strong></td>
<td>«این اسکریپت روی دیتاست ۲۰۰ هزار ردیفی کند است. آن را پروفایل کن، از <code>float32</code>، <code>n_jobs=-1</code> یا نمونه‌برداری هوشمند برای بخش سنگین استفاده کن و دوباره اجرا کن.»</td>
</tr>
<tr>
<td><strong>خطای <code>ValueError: Input X contains NaN</code></strong></td>
<td>«به دلیل ساخت ویژگی‌های <code>lag</code> یا وجود مقادیر گمشده، Scikit-learn خطای <code>NaN</code> می‌دهد. ریشه خطا را توضیح بده و با <code>SimpleImputer</code> داخل <code>Pipeline</code> یا حذف ردیف‌های ابتدایی اصلاحش کن.»</td>
</tr>
<tr>
<td><strong>ضریب <span data-math="inline" data-tex="R^2">R^2</span> مشکوک است (خیلی نزدیک به <code>1.00</code> یا منفی!)</strong></td>
<td>«ضریب <span data-math="inline" data-tex="R^2">R^2</span> مدل ما غیرعادی به نظر می‌رسد. چک کن آیا <strong>نشت داده (Data Leakage)</strong> رخ داده یا ترتیب زمانی داده‌ها به هم ریخته است؟ بررسی و اصلاح کن.»</td>
</tr>
<tr>
<td><strong>نمودار Matplotlib شلوغ یا ناخواناست</strong></td>
<td>«نمودار <code>[نام فایل]</code> را بررسی کن؛ برچسب‌ها روی هم افتاده‌اند و نقاط خیلی شلوغ‌اند. چیدمان، اندازه فونت و نوع نمایش (مثلاً <code>hexbin</code> یا <code>resample</code>) را اصلاح کن تا کاملاً خوانا شود.»</td>
</tr>
</tbody></table>
<hr />
<h2>جمع‌بندی جلسه پنجم: از کاربر ابزار تا کارگردان علم داده</h2>
<p>در این جلسه بدون نوشتن حتی یک خط کد دستی، اما با <strong>فهم دقیق مفاهیم علمی</strong> و <strong>هدایت هوشمندانه ایجنت کیلوکد</strong>، یک چرخه کامل علم داده روی یک فایل بزرگ واقعی از Kaggle پیاده کردیم:</p>
<ul>
<li><strong><code>Pandas</code></strong> را در مقیاس واقعی دیدیم: مدیریت صدها هزار ردیف، کاهش مصرف حافظه، تجمیع زمانی (<code>Resampling</code>) و مهندسی ویژگی.</li>
<li><strong><code>SciPy</code> و <code>Scikit-learn</code></strong> را در تحلیل آماری پیشرفته دیدیم: اثبات آماری تفاوت‌ها و تغییر اقلیم، تشخیص روابط غیرخطی، کشف ناهنجاری چندمتغیره و خوشه‌بندی خودکار.</li>
<li><strong><code>Matplotlib</code></strong> را در سطح حرفه‌ای دیدیم: از نمودارهای مخصوص داده‌های بزرگ (<code>hexbin</code>) و هیت‌مپ‌های تقویمی تا داشبوردهای مدیریتی <code>GridSpec</code> و سفارشی‌سازی کامل.</li>
<li><strong><code>Scikit-learn (ML)</code></strong> را به شکل اصولی تجربه کردیم: جلوگیری از نشت داده، تقسیم زمانی، <code>Pipeline</code>، مقایسه مدل‌ها و تفسیر خطاها.</li>
</ul>`,
  },
];
