# «Golografiya va Furye optikasi asoslari»: test savollari (birinchi variant — to'g'ri) va parametrli masalalar.
# Matn standart lotin yozuvida; build vaqtida ş/ç/ö/ğ ga o'tkaziladi.
# Masala: (matn, birlik, JS-ifoda, parametrlar, nisbiy aniqlik, simulyatsiyaga havola)
T = {}

T['bob-01'] = dict(mcq=[
 ("Golografiya nima?", ["To'lqinning amplitudasi va fazasini interferensiya orqali yozib olish va difraksiya orqali qayta tiklash usuli", "Faqat intensivlikni qayd etuvchi fotografiya turi", "Stereojuftlik yordamida chuqurlik hosil qilish usuli", "Lazer nurini kuchaytirish usuli"]),
 ("Nima uchun oddiy fotoplyonka yoki sensor faza axborotini qayd eta olmaydi?", ["Optik chastotalar (~10¹⁴–10¹⁵ Gs) juda yuqori, qabul qilgich faqat o'rtacha intensivlikni qayd etadi", "Sensorlarning piksellari juda katta", "Faza faqat qorong'ida mavjud", "Fotoplyonka faqat qizil nurga sezgir"]),
 ("Gologrammada yozilgan intensivlik qaysi ifoda bilan beriladi?", ["I = |O|² + |R|² + OR* + O*R", "I = |O|² − |R|²", "I = |O + R|", "I = O·R"]),
 ("Tayanch to'lqinning vazifasi nima?", ["Fazasi ma'lum to'lqin bo'lib, obyekt to'lqini fazasini intensivlikka kodlaydi", "Obyektni yoritadi va soya hosil qiladi", "Plastinkani qizdiradi", "Tasvirni kattalashtiradi"]),
 ("Qayta tiklashda gologrammadan o'tgan to'lqin nechta haddan iborat?", ["To'rtta: nolinchi tartib, gal maydoni, mavhum va haqiqiy tasvir", "Ikkita: mavhum va haqiqiy tasvir", "Bitta: obyekt to'lqini", "Uchta: qizil, yashil, ko'k"]),
 ("Golografiya nazariyasini kim va qachon e'lon qilgan?", ["D. Gabor, 1948-yil", "G. Lippman, 1891-yil", "Yu. Denisyuk, 1962-yil", "S. Benton, 1968-yil"]),
 ("Golografiya amalda keng rivojlanishiga nima sabab bo'ldi?", ["1960-yilda lazerning yaratilishi", "Raqamli kameralarning paydo bo'lishi", "Rangli fotoplyonkaning ixtirosi", "Televizorning ixtirosi"]),
 ("Leyt–Upatniyeks sxemasining Gabor sxemasidan afzalligi nimada?", ["Oğma tayanch to'lqin tufayli egizak tasvirlar fazoda ajraladi", "Lazer kerak bo'lmaydi", "Gologramma oq yorug'likda yoziladi", "Obyekt shaffof bo'lishi shart"]),
 ("Denisyuk gologrammasining o'ziga xosligi nimada?", ["Obyekt va tayanch to'lqinlar emulsiyaga qarama-qarshi tomonlardan tushadi, oq yorug'likda tiklanadi", "Faqat kompyuterda hisoblanadi", "Tayanch to'lqinsiz yoziladi", "Faqat infraqizil nurda ko'rinadi"]),
 ("Gologrammaning kichik bo'lagi ham butun tasvirni tiklashining sababi nima?", ["Obyektning har bir nuqtasidan chiqqan yorug'lik gologrammaning butun yuzasiga tushadi", "Gologramma ichida obyektning kichik nusxalari bor", "Plastinka shaffof", "Tasvir faqat markazda yozilgan"]),
 ("Kamalak gologrammasi oq yorug'likda kuzatilishi uchun nimadan voz kechadi?", ["Vertikal parallaksdan", "Gorizontal parallaksdan", "Rangdan", "Yorqinlikdan"]),
 ("Raqamli golografiyada gologramma qayerga yoziladi?", ["CCD yoki CMOS sensorga, tiklash esa sonli hisoblanadi", "Faqat kumush galogenidli plastinkaga", "Magnit lentaga", "Qog'ozga bosiladi"]),
], prob=[
 ("λ = {lam} nm lazer nurlanishining tebranish chastotasini 10¹⁴ Gs birliklarida toping (c = 3·10⁸ m/s).", "·10¹⁴ Gs", "3e8/(lam*1e-9)/1e14", {'lam': [405, 680, 1]}, 0.02, False),
 ("Ikki yassi to'lqin θ = {th}° burchak ostida uchrashadi, λ = {lam} nm. Interferension polosalar davrini mikrometrlarda toping.", "mkm", "lam*1e-3/(2*Math.sin(th*Math.PI/360))", {'lam': [450, 650, 1], 'th': [5, 90, 1]}, 0.02, False),
 ("Tayanch to'lqin θ = {th}° burchak ostida tushadi, obyekt to'lqini normal, λ = {lam} nm. Gologrammadagi taşuvchi polosalar chastotasini (mm⁻¹) toping. Simulyatsiyada tekshiring.", "mm⁻¹", "Math.sin(th*Math.PI/180)/(lam*1e-6)", {'lam': [450, 650, 1], 'th': [1, 30, 0.5]}, 0.02, True),
 ("Tayanch to'lqin amplitudasi obyekt to'lqini amplitudasidan m = {m} marta katta. Polosalar ko'rinuvchanligini V = 2|O||R|/(|O|² + |R|²) bo'yicha toping.", "", "2*m/(1+m*m)", {'m': [1.5, 8, 0.1]}, 0.02, False),
])

T['bob-02'] = dict(mcq=[
 ("Golografiya va Furye optikasi masalalari asosan qaysi yaqinlashuvda yechiladi?", ["Skalyar to'lqin optikasi", "Geometrik optika", "Kvant elektrodinamikasi", "Nisbiylik nazariyasi"]),
 ("Yorug'likning muhitdagi tezligi qanday ifodalanadi?", ["v = c/n", "v = c·n", "v = c/n²", "v = n/c"]),
 ("Monoxromatik to'lqin kompleks amplitudasi qaysi tenglamani qanoatlantiradi?", ["Gelmgols tenglamasi (∇² + k²)U = 0", "Shredinger tenglamasi", "Puasson tenglamasi", "Laplas tenglamasi ∇²U = 0"]),
 ("Yassi to'lqinning z = 0 tekislikdagi fazoviy chastotasi qanday?", ["f_X = sin θ/λ", "f_X = λ/sin θ", "f_X = λ·sin θ", "f_X = cos θ/λ"]),
 ("Paraksial yaqinlashuvda sferik to'lqin tekislikda qanday faza beradi?", ["Kvadratik faza exp[jk(x² + y²)/2z]", "Chiziqli faza", "Doimiy faza", "Kubik faza"]),
 ("Detektorlar qaysi kattalikni qayd etadi?", ["Intensivlik I = |U|²", "Kompleks amplituda U", "Faza φ", "Elektr maydon kuchlanganligining oniy qiymati"]),
 ("Yozuv materialiga ta'sir nima bilan aniqlanadi?", ["Ekspozitsiya E = I·T", "Faqat to'lqin uzunligi bilan", "Faqat quvvat bilan", "Plastinka rangi bilan"]),
 ("Snell qonuni qanday xossaning natijasi sifatida talqin qilinadi?", ["Chegarada fazoviy chastotaning saqlanishi", "Energiyaning saqlanishi", "Zaryadning saqlanishi", "Massa saqlanishi"]),
 ("TEM₀₀ lazer dastasining tarqalish burchagi qanday ifodalanadi?", ["θ₀ = λ/(πw₀)", "θ₀ = πw₀/λ", "θ₀ = λ·w₀", "θ₀ = w₀/λ"]),
 ("Reley masofasi qanday ifodalanadi?", ["z_R = πw₀²/λ", "z_R = λ/(πw₀²)", "z_R = 2w₀/λ", "z_R = λw₀"]),
 ("Gauss dastasi belida to'lqin fronti qanday bo'ladi?", ["Yassi (egrilik radiusi cheksiz)", "Eng kuchli egilgan", "Silindrsimon", "Konussimon"]),
 ("Nima uchun golografiyada yuqori kogerentli lazerlar zarur?", ["Interferension manzara barqaror va kontrastli bo'lishi uchun", "Plastinkani qizdirish uchun", "Rangli tasvir olish uchun", "Ko'zni himoya qilish uchun"]),
], prob=[
 ("Sindirish ko'rsatkichi n = {n} bo'lgan muhitda λ₀ = {lam} nm yorug'likning to'lqin uzunligini (nm) toping.", "nm", "lam/n", {'n': [1.33, 1.9, 0.01], 'lam': [405, 680, 1]}, 0.01, False),
 ("λ = {lam} nm yassi to'lqin z o'qiga {th}° burchak ostida tarqaladi. z = 0 tekislikdagi fazoviy chastota f_X ni (mm⁻¹) toping.", "mm⁻¹", "Math.sin(th*Math.PI/180)/(lam*1e-6)", {'lam': [405, 680, 0.5], 'th': [2, 45, 1]}, 0.02, False),
 ("Gauss dastasining beli w₀ = {w} mm, λ = {lam} nm. Reley masofasini metrlarda toping. Simulyatsiyada tekshiring.", "m", "Math.PI*(w*1e-3)**2/(lam*1e-9)", {'w': [0.2, 2, 0.05], 'lam': [405, 1064, 1]}, 0.02, True),
 ("Qalinligi d = {d} mkm, sindirish ko'rsatkichi n = {n} bo'lgan qatlam havoga nisbatan qanday faza kechikishi beradi (λ₀ = {lam} nm)? Javob radianlarda.", "rad", "2*Math.PI*(n-1)*d*1e3/lam", {'d': [0.5, 5, 0.1], 'n': [1.4, 1.7, 0.01], 'lam': [405, 680, 1]}, 0.02, False),
])

T['bob-03'] = dict(mcq=[
 ("Ikki kogerent to'lqin ustma-ust tushganda natijaviy intensivlik qanday?", ["I = I₁ + I₂ + 2√(I₁I₂)·cos Δφ", "I = I₁ + I₂", "I = I₁·I₂", "I = |I₁ − I₂|"]),
 ("Polosalar ko'rinuvchanligi dastalar nisbati K orqali qanday ifodalanadi?", ["V = 2√K/(1 + K)", "V = K/(1 + K)", "V = (1 − K)/(1 + K)", "V = √K"]),
 ("Ko'rinuvchanlik qachon maksimal (V = 1) bo'ladi?", ["Dastalar intensivliklari teng bo'lganda", "Tayanch dasta 10 marta kuchli bo'lganda", "Dastalar perpendikulyar bo'lganda", "Faqat qizil yorug'likda"]),
 ("Ikki yassi to'lqin interferensiyasida polosalar davri qanday?", ["Λ = λ/[2 sin(θ/2)]", "Λ = λ·sin θ", "Λ = 2λ/θ", "Λ = λ/θ²"]),
 ("Ikki yassi to'lqin interferensiyasida polosalar tekisliklari qanday joylashadi?", ["Panjara vektori K = k₁ − k₂ ga perpendikulyar, to'lqin vektorlari bissektrisasiga parallel", "To'lqin vektorlaridan biriga parallel", "Har doim gorizontal", "Tasodifiy yo'nalishda"]),
 ("Yung tajribasida polosalar davri qanday aniqlanadi?", ["Δx = λL/d", "Δx = λd/L", "Δx = dL/λ", "Δx = λ/(dL)"]),
 ("Sferik va yassi to'lqinlar interferensiyasi nimani hosil qiladi?", ["Zona plastinkasini", "Parallel polosalarni", "Bir tekis yorug' maydonni", "Spiral polosalarni"]),
 ("Nuqtaning gologrammasi nima?", ["Zona plastinkasi", "Bitta yorug' nuqta", "Qora doira", "To'g'ri chiziqlar to'plami"]),
 ("Maykelson interferometrida ko'zgu siljiganda bitta polosa o'tishi qanday siljishga mos keladi?", ["λ/2", "λ", "2λ", "λ/4"]),
 ("Golografik interferometriyada polosalar qanday kattalikka mos keladi?", ["Taxminan λ/2 ga teng deformatsiyaga", "1 mm siljishga", "Haroratning 1° o'zgarishiga", "Obyekt rangiga"]),
 ("Qarama-qarshi yo'nalgan ikki to'lqin (havoda) qanday davrli turg'un to'lqin beradi?", ["λ/2", "λ", "2λ", "λ/4"]),
 ("Gabor zona plastinkasida m-yorug' halqa radiusi qanday?", ["ρ_m = √(2mλz₀)", "ρ_m = mλz₀", "ρ_m = λz₀/m", "ρ_m = √(mz₀/λ)"]),
], prob=[
 ("Ikki to'lqin intensivliklari I₁ = {a} mVt/sm² va I₂ = {b} mVt/sm². Natijaviy intensivlikning maksimal qiymatini (mVt/sm²) toping.", "mVt/sm²", "(Math.sqrt(a)+Math.sqrt(b))**2", {'a': [1, 10, 0.5], 'b': [0.5, 5, 0.5]}, 0.02, False),
 ("Yung tajribasida λ = {lam} nm, ekrangacha masofa L = {L} m, tirqishlar orasidagi masofa d = {d} mm. Polosalar davrini millimetrlarda toping. Simulyatsiyada tekshiring.", "mm", "lam*1e-6*L*1000/d", {'lam': [405, 680, 1], 'L': [0.5, 4, 0.1], 'd': [0.1, 2, 0.05]}, 0.02, True),
 ("Ko'rinuvchanlik V = {V} bo'lishi uchun dastalar nisbati K qanday bo'lishi kerak (K > 1)?", "", "((1+Math.sqrt(1-V*V))/V)**2", {'V': [0.3, 0.95, 0.05]}, 0.02, False),
 ("Maykelson interferometrida ko'zgu siljitilganda detektor N = {N} ta polosani sanadi, λ = {lam} nm. Ko'zgu necha mikrometrga siljigan?", "mkm", "N*lam*1e-3/2", {'N': [100, 3000, 10], 'lam': [405, 680, 0.5]}, 0.02, False),
])

T['bob-04'] = dict(mcq=[
 ("Difraksiya nima?", ["To'lqinlarning geometrik optika qonunlaridan og'ishi", "Yorug'likning yutilishi", "Yorug'likning faqat qaytishi", "Yorug'lik chastotasining o'zgarishi"]),
 ("Difraksiyaning qat'iy skalyar ifodasi qaysi?", ["Reley–Zommerfeld formulasi", "Snell qonuni", "Malyus qonuni", "Bregg sharti"]),
 ("Erkin fazoda tarqalish qanday tizim sifatida qaraladi?", ["Chiziqli, siljishga invariant tizim", "Nochiziqli tizim", "Vaqt bo'yicha o'zgaruvchan tizim", "Faqat amplitudali tizim"]),
 ("Frenel va Fraungofer zonalari qaysi kattalik bilan farqlanadi?", ["Frenel soni N_F = w²/(λz)", "Abbe soni", "Reynolds soni", "Klayn–Kuk parametri"]),
 ("Fraungofer manzarasi nima?", ["Apertura maydonining Furye almashtirishi", "Aperturaning geometrik soyasi", "Aperturaning kvadrati", "Doimo bir tekis yorug' maydon"]),
 ("To'g'ri burchakli apertura Fraungofer zonasida qanday manzara beradi?", ["sinc² ko'rinishidagi", "Eyri halqalari", "Gauss doğı", "Bessel halqalari"]),
 ("Eyri diskining radiusi qanday?", ["1,22λz/D", "λz/D", "0,5λz/D", "2λD/z"]),
 ("Panjara tenglamasi qaysi?", ["sin θ_m = sin θ_i + mλ/Λ", "sin θ_m = mΛ/λ", "θ_m = mλΛ", "cos θ_m = mλ/Λ"]),
 ("Yupqa sinusoidal amplitudali panjara birinchi tartibining maksimal samaradorligi qancha?", ["6,25 %", "33,8 %", "100 %", "50 %"]),
 ("Yupqa sinusoidal fazaviy panjara birinchi tartibining maksimal samaradorligi qancha?", ["33,8 %", "6,25 %", "100 %", "3,7 %"]),
 ("Talbot effekti nimadan iborat?", ["Davriy struktura z_T = 2Λ²/λ masofada o'z-o'zini takrorlaydi", "Panjara faqat bitta tartib beradi", "Yorug'lik panjarada yutiladi", "Tirqish kengayganda manzara kengayadi"]),
 ("Tirqish torayganda Fraungofer manzarasi qanday o'zgaradi?", ["Kengayadi", "Torayadi", "O'zgarmaydi", "Yo'qoladi"]),
], prob=[
 ("Doiraviy teshik diametri D = {D} mm, λ = {lam} nm, linzaning fokus masofasi f = {f} mm. Fokal tekislikdagi Eyri diskining radiusini mikrometrlarda toping. Simulyatsiyada tekshiring.", "mkm", "1.22*lam*1e-6*f/D*1000", {'D': [0.2, 2, 0.05], 'lam': [405, 680, 1], 'f': [100, 1000, 10]}, 0.02, True),
 ("Kengligi 2w = {a} mm tirqish λ = {lam} nm yorug'lik bilan yoritilgan. z = {z} m masofada Frenel soni N_F = w²/(λz) ni toping.", "", "(a/2*1e-3)**2/(lam*1e-9*z)", {'a': [0.1, 1, 0.05], 'lam': [405, 680, 1], 'z': [0.05, 3, 0.05]}, 0.02, False),
 ("Chiziqlar zichligi {nu} chiziq/mm bo'lgan panjaraga λ = {lam} nm yorug'lik normal tushadi. Birinchi tartib difraksiya burchagini gradusda toping.", "°", "Math.asin(lam*1e-6*nu)*180/Math.PI", {'nu': [100, 1200, 50], 'lam': [405, 680, 1]}, 0.02, False),
 ("Davri Λ = {L} mkm bo'lgan panjara uchun λ = {lam} nm da Talbot masofasini millimetrlarda toping.", "mm", "2*(L*1e-3)**2/(lam*1e-6)", {'L': [5, 50, 1], 'lam': [405, 680, 1]}, 0.02, False),
])

T['bob-05'] = dict(mcq=[
 ("Kogerentlik nima?", ["Maydon tebranishlari orasidagi korrelyatsiya darajasi", "Yorug'lik intensivligi", "Yorug'lik tezligi", "Muhitning sindirish ko'rsatkichi"]),
 ("Vaqt bo'yicha kogerentlik nimaga bog'liq?", ["Manbaning spektral kengligiga", "Manbaning burchak o'lchamiga", "Detektor o'lchamiga", "Polyarizatsiyaga"]),
 ("Fazoviy kogerentlik nimaga bog'liq?", ["Manbaning burchak o'lchamiga", "Faqat spektral kenglikka", "Ekspozitsiya vaqtiga", "Plastinka qalinligiga"]),
 ("Kogerentlik uzunligi qanday baholanadi?", ["L_c ~ λ²/Δλ", "L_c ~ Δλ/λ²", "L_c ~ λ·Δλ", "L_c ~ λ/Δλ²"]),
 ("Viner–Xinchin teoremasiga ko'ra kogerentlik funksiyasi nima?", ["Spektral zichlikning Furye obrazi", "Intensivlikning kvadrati", "Manba diametri", "Polyarizatsiya darajasi"]),
 ("Van Sittert–Sernike teoremasi nimani bog'laydi?", ["Fazoviy kogerentlikni manba intensivligining Furye obrazi bilan", "Vaqt va chastotani", "Amplituda va fazani", "Sindirish va qaytishni"]),
 ("Polosalar ko'rinuvchanligi kogerentlik darajasi bilan qanday bog'langan?", ["V = |γ| (teng intensivliklarda)", "V = γ²", "V = 1/γ", "Bog'lanmagan"]),
 ("Golografiyada dastalar yo'llari farqiga qanday talab qo'yiladi?", ["Kogerentlik uzunligidan kichik bo'lishi kerak", "Kogerentlik uzunligidan katta bo'lishi kerak", "Aniq 1 m bo'lishi kerak", "Ahamiyati yo'q"]),
 ("Ortogonal polyarizatsiyalangan ikki to'lqin qanday interferensiya beradi?", ["Interferensiyalashmaydi", "Maksimal kontrastli polosalar beradi", "Faqat qizil polosalar beradi", "Ikki baravar kontrast beradi"]),
 ("Golografik yozishda maksimal kontrastni qaysi polyarizatsiya ta'minlaydi?", ["s-polyarizatsiya (tushish tekisligiga perpendikulyar)", "p-polyarizatsiya", "Doiraviy polyarizatsiya", "Qutblanmagan yorug'lik"]),
 ("Qisman polyarizatsiyalangan yorug'lik qanday tavsiflanadi?", ["Stoks parametrlari bilan", "Faqat Jons vektori bilan", "Faqat intensivlik bilan", "Reley masofasi bilan"]),
 ("Bryuster burchagi qanday aniqlanadi?", ["tg θ_B = n₂/n₁", "sin θ_B = n₂/n₁", "cos θ_B = n₁n₂", "θ_B = 45° har doim"]),
], prob=[
 ("Spektral kengligi Δλ = {dl} nm bo'lgan manba uchun (λ = {lam} nm) kogerentlik uzunligini L_c = λ²/Δλ bo'yicha millimetrlarda toping. Simulyatsiyada tekshiring.", "mm", "(lam*1e-6)**2/(dl*1e-6)", {'dl': [0.002, 0.1, 0.001], 'lam': [405, 680, 1]}, 0.02, True),
 ("Burchak diametri θ_s = {th} mrad bo'lgan doiraviy manba uchun (λ = {lam} nm) fazoviy kogerentlik kengligini millimetrlarda toping.", "mm", "1.22*lam*1e-6/(th*1e-3)", {'th': [0.2, 5, 0.1], 'lam': [405, 680, 1]}, 0.02, False),
 ("Sindirish ko'rsatkichi n = {n} bo'lgan shisha uchun Bryuster burchagini gradusda toping.", "°", "Math.atan(n)*180/Math.PI", {'n': [1.33, 1.9, 0.01]}, 0.01, False),
 ("Ikki teng intensivlikli chiziqli polyarizatsiyalangan to'lqin polyarizatsiya tekisliklari orasidagi burchak {a}°. Polosalar ko'rinuvchanligini toping.", "", "Math.cos(a*Math.PI/180)", {'a': [5, 75, 1]}, 0.02, False),
])

T['bob-06'] = dict(mcq=[
 ("Furye optikasi optik tizimlarni qanday tahlil qiladi?", ["Chiziqli tizimlar sifatida, maydonni fazoviy chastotalar to'plami sifatida", "Faqat nurlar yo'li sifatida", "Kvant jarayonlari sifatida", "Faqat energiya balansi sifatida"]),
 ("Ikki o'lchamli Furye almashtirishi optikada nimani bildiradi?", ["Maydonni yassi to'lqinlarga yoyishni", "Maydonni nuqtalarga ajratishni", "Intensivlikni o'lchashni", "Rangni ajratishni"]),
 ("Masshtab teoremasiga ko'ra funksiya torayganda spektr qanday o'zgaradi?", ["Kengayadi", "Torayadi", "O'zgarmaydi", "Yo'qoladi"]),
 ("Siljish teoremasiga ko'ra funksiya siljitilsa spektrga nima bo'ladi?", ["Spektrga chiziqli faza ko'paytuvchisi qo'shiladi, modul o'zgarmaydi", "Spektr moduli ikki baravar ortadi", "Spektr ham xuddi shunday siljiydi", "Spektr nolga aylanadi"]),
 ("O'rama teoremasi nimani bildiradi?", ["Ikki funksiya o'ramasining spektri spektrlar ko'paytmasiga teng", "O'rama spektri spektrlar yig'indisiga teng", "O'rama har doim nolga teng", "O'rama faqat davriy funksiyalarga tegishli"]),
 ("rect(x) funksiyaning Furye obrazi qaysi?", ["sinc(f_X)", "Gauss funksiyasi", "comb funksiyasi", "δ-funksiya"]),
 ("Gauss funksiyasining Furye obrazi qanday?", ["Yana Gauss funksiyasi", "sinc funksiyasi", "Bessel funksiyasi", "To'g'ri burchak funksiyasi"]),
 ("circ funksiyaning Furye obrazi qanday manzara beradi?", ["Eyri halqalarini (Bessel J₁ funksiyasi orqali)", "sinc² polosalarini", "Bitta nuqtani", "Gauss doğini"]),
 ("Tasvir strukturasi asosan spektrning qaysi qismida saqlanadi?", ["Fazasida", "Modulida", "Faqat nol chastotada", "Hech qaysisida"]),
 ("Burchak spektri usulida tarqalish qanday amalga oshiriladi?", ["Har bir yassi to'lqin komponentasi H = exp[j2π(z/λ)√(1 − (λf_X)² − (λf_Y)²)] ga ko'paytiriladi", "Har bir nuqta alohida siljitiladi", "Intensivlik kvadratga oshiriladi", "Faqat nol chastota saqlanadi"]),
 ("Fazoviy chastotasi ρ > 1/λ bo'lgan komponentalarga nima bo'ladi?", ["Ular so'nuvchi (evanessent) bo'lib, tarqalmaydi", "Ular kuchayadi", "Ular o'zgarishsiz tarqaladi", "Ular rangini o'zgartiradi"]),
 ("Fazoviy chastota f_X ga mos yassi to'lqin yo'nalishi qanday?", ["sin θ = λf_X", "sin θ = f_X/λ", "θ = f_X", "cos θ = λ/f_X"]),
], prob=[
 ("Kengligi a = {a} mm tirqish uchun spektrning birinchi nollari qaysi fazoviy chastotalarda joylashadi? Musbat qiymatni mm⁻¹ da yozing. Simulyatsiyada tekshiring.", "mm⁻¹", "1/a", {'a': [0.05, 2, 0.05]}, 0.02, True),
 ("λ = {lam} nm uchun fazoviy chastotasi {f} mm⁻¹ bo'lgan komponentaga mos yassi to'lqin yo'nalishini gradusda toping.", "°", "Math.asin(lam*1e-6*f)*180/Math.PI", {'lam': [405, 680, 1], 'f': [50, 1200, 10]}, 0.02, False),
 ("exp(−πx²/a²) Gauss funksiyasida a = {a} mm. Spektrning 1/e darajasidagi to'liq kengligini mm⁻¹ da toping.", "mm⁻¹", "2/(a*Math.sqrt(Math.PI))", {'a': [0.2, 3, 0.1]}, 0.02, False),
 ("λ = {lam} nm, fazoviy chastotasi f_X = {f} mm⁻¹ bo'lgan so'nuvchi komponenta amplitudasi qanday masofada e marta kamayadi? Javobni nanometrlarda yozing.", "nm", "1e6/(2*Math.PI*Math.sqrt(f*f-1/(lam*1e-6)**2))", {'lam': [450, 680, 1], 'f': [2600, 4500, 50]}, 0.02, False),
])

T['bob-07'] = dict(mcq=[
 ("Yupqa linzaning paraksial o'tkazish koeffitsiyenti qanday?", ["t_l = exp[−jk(x² + y²)/(2f)]", "t_l = exp[jkx]", "t_l = 1", "t_l = rect(x/f)"]),
 ("Yig'uvchi linza yassi to'lqinni qanday to'lqinga aylantiradi?", ["Fokusga yig'iluvchi sferik to'lqinga", "Yana yassi to'lqinga", "Silindrik to'lqinga", "So'nuvchi to'lqinga"]),
 ("Kogerent yoritilgan transparantning Furye almashtirishi qayerda kuzatiladi?", ["Linzaning orqa fokal tekisligida", "Linzaning o'zida", "Transparant tekisligida", "Cheksizlikda faqat"]),
 ("Linza fokal tekisligidagi koordinata u va fazoviy chastota qanday bog'langan?", ["f_X = u/(λf)", "f_X = λfu", "f_X = u·f/λ", "f_X = λ/(uf)"]),
 ("Transparant old fokal tekislikda (d = f) bo'lsa, nima hosil bo'ladi?", ["Qo'shimcha kvadratik fazasiz aniq Furye almashtirishi", "Tasvirning o'zi", "Faqat intensivlik spektri, faza bilan buzilgan", "Hech narsa"]),
 ("Transparant linza orqasida joylashsa, Furye almashtirishi masshtabi nimaga proporsional?", ["λd ga, uni d ni o'zgartirib sozlash mumkin", "Faqat f ga", "Faqat λ ga", "Hech narsaga bog'liq emas"]),
 ("4f tizim qanday tasvir beradi?", ["Ikki ketma-ket Furye almashtirishidan keyin ag'darilgan tasvir", "Kattalashgan to'g'ri tasvir", "Faqat spektr", "Golografik tasvir"]),
 ("4f tizimning Furye tekisligida nima qilish mumkin?", ["Spektrga to'g'ridan-to'g'ri ishlov berish (filtrlash)", "Faqat tasvirni ko'rish", "Lazerni sozlash", "Hech narsa"]),
 ("f₁ va f₂ linzali 4f tizimning kattalashtirishi qanday?", ["M = −f₂/f₁", "M = f₁/f₂", "M = f₁f₂", "M = 1"]),
 ("Linza bilan Furye almashtirishi qaysi qurilmalarning asosidir?", ["Furye gologrammalari, golografik proyeksiya va optik korrelyatorlar", "Faqat ko'zoynaklar", "Fotometrlar", "Termometrlar"]),
 ("Transparant linza oldida d ≠ f masofada bo'lsa, intensivlik spektri haqida nima deyish mumkin?", ["Intensivlik (quvvat spektri) o'zgarmaydi, faqat qo'shimcha faza paydo bo'ladi", "Intensivlik nolga aylanadi", "Intensivlik ikki baravar ortadi", "Spektr ag'dariladi"]),
 ("Linzalar yasovchilarining formulasi qaysi?", ["1/f = (n − 1)(1/R₁ − 1/R₂)", "f = nR₁R₂", "1/f = n(R₁ + R₂)", "f = (n + 1)/R"]),
], prob=[
 ("Egrilik radiuslari R₁ = {R1} mm va R₂ = −{R2} mm, sindirish ko'rsatkichi n = {n} bo'lgan linzaning fokus masofasini millimetrlarda toping.", "mm", "1/((n-1)*(1/R1+1/R2))", {'R1': [50, 300, 10], 'R2': [50, 300, 10], 'n': [1.45, 1.8, 0.01]}, 0.02, False),
 ("f = {f} mm, λ = {lam} nm. Fazoviy chastotasi {nu} mm⁻¹ bo'lgan panjaraning birinchi tartiblari fokal tekislikda o'qdan qanday masofada joylashadi (mm)?", "mm", "lam*1e-6*f*nu", {'f': [100, 1000, 10], 'lam': [405, 680, 1], 'nu': [5, 80, 1]}, 0.02, False),
 ("4f tizimda f = {f} mm, λ = {lam} nm. Fazoviy chastotasi f_c = {fc} mm⁻¹ dan yuqori komponentalarni to'sish uchun Furye tekisligiga qo'yiladigan diafragma radiusini (mm) toping. Simulyatsiyada tekshiring.", "mm", "lam*1e-6*f*fc", {'f': [50, 500, 5], 'lam': [405, 680, 1], 'fc': [1, 12, 0.25]}, 0.02, True),
 ("4f tizimda f₁ = {f1} mm, f₂ = {f2} mm. Chiqish tasvirining kattalashtirishini (ishorasi bilan) toping.", "", "-f2/f1", {'f1': [50, 300, 10], 'f2': [50, 600, 10]}, 0.01, False),
])

T['bob-08'] = dict(mcq=[
 ("Difraksiya bilan cheklangan tizimda nuqtaning tasviri (PSF) nima?", ["Qorachiqning Fraungofer manzarasi", "Ideal nuqta", "Geometrik soya", "Tasodifiy dog'"]),
 ("Kogerent tizim qaysi kattalikka nisbatan chiziqli?", ["Amplitudaga", "Intensivlikka", "Faqat fazaga", "Chiziqli emas"]),
 ("Nokogerent tizim qaysi kattalikka nisbatan chiziqli?", ["Intensivlikka", "Amplitudaga", "Faqat fazaga", "Chiziqli emas"]),
 ("Kogerent tizimning kesish chastotasi qanday?", ["f₀ = NA/λ", "f₀ = 2NA/λ", "f₀ = λ/NA", "f₀ = NA·λ"]),
 ("Nokogerent tizimning kesish chastotasi kogerentnikiga nisbatan qanday?", ["Ikki baravar katta (2f₀)", "Teng", "Ikki baravar kichik", "Nolga teng"]),
 ("Nokogerent tizimning optik uzatish funksiyasi (OUF) nimaga teng?", ["Qorachiq funksiyasining avtokorrelyatsiyasiga", "Qorachiq funksiyasining o'ziga", "PSF ning kvadratiga", "Doimiy songa"]),
 ("Reley mezoni qanday?", ["δ_R = 0,61λ/NA", "δ_R = 0,47λ/NA", "δ_R = λ/(2NA)", "δ_R = 1,22λ·NA"]),
 ("Sparrou mezoni qanday?", ["0,47λ/NA", "0,61λ/NA", "λ/NA", "1,22λ/NA"]),
 ("Kogerent yoritishda ikki nuqtaning ajralishi nimaga bog'liq?", ["Nuqtalar fazalariga", "Faqat ularning rangiga", "Faqat masofaga", "Hech narsaga"]),
 ("Aberratsiyalar qanday hisobga olinadi?", ["Umumlashgan qorachiq funksiyasi P·exp(jkW) orqali", "Faqat intensivlikni kamaytirib", "Linzani almashtirib", "Hisobga olinmaydi"]),
 ("Fokus chuqurligi qanday baholanadi?", ["±λ/(2NA²)", "±λ·NA", "±NA/λ", "±2λ/NA"]),
 ("Golografik tasvirning ko'ndalang ajrata olish qobiliyati qanday baholanadi?", ["δ_x ≈ 1,22λz/D", "δ_x ≈ D/z", "δ_x ≈ λ/D", "δ_x ≈ zD/λ"]),
], prob=[
 ("f = {f} mm linza obyektdan z₁ = {z} mm masofada. Tasvir masofasini millimetrlarda toping.", "mm", "1/(1/f-1/z)", {'f': [50, 200, 5], 'z': [250, 600, 10]}, 0.02, False),
 ("Obyektiv diametri D = {D} mm, fokus masofasi f = {f} mm, λ = {lam} nm. Kogerent kesish chastotasini (chiziq/mm) toping (NA = D/2f).", "chiziq/mm", "D/(2*f)/(lam*1e-6)", {'D': [5, 50, 1], 'f': [50, 200, 5], 'lam': [405, 680, 1]}, 0.02, False),
 ("NA = {NA} obyektiv uchun λ = {lam} nm da Reley mezoni bo'yicha ajrata olish qobiliyatini mikrometrlarda toping. Simulyatsiyada tekshiring.", "mkm", "0.61*lam*1e-3/NA", {'NA': [0.1, 0.9, 0.01], 'lam': [405, 680, 1]}, 0.02, True),
 ("NA = {NA} va λ = {lam} nm uchun fokus chuqurligini (± qiymat, mikrometrlarda) toping.", "mkm", "lam*1e-3/(2*NA*NA)", {'NA': [0.05, 0.4, 0.01], 'lam': [405, 680, 1]}, 0.02, False),
])

T['bob-09'] = dict(mcq=[
 ("4f tizimda Furye tekisligidagi niqob qanday vazifani bajaradi?", ["Uzatish funksiyasi vazifasini", "Yorug'lik manbai vazifasini", "Detektor vazifasini", "Linza vazifasini"]),
 ("Abbe–Porter tajribalari nimani isbotlaydi?", ["Tasvir difraksiya tartiblarining interferensiyasi natijasida hosil bo'lishini", "Yorug'likning zarracha ekanini", "Linza tasvirni faqat kattalashtirishini", "Rang ajralishini"]),
 ("Past chastotali filtr tasvirga qanday ta'sir qiladi?", ["Tasvirni silliqlaydi, mayda tafsilotlarni olib tashlaydi", "Chegaralarni ajratadi", "Tasvirni ag'daradi", "Hech qanday ta'sir qilmaydi"]),
 ("Yuqori chastotali filtr nima qiladi?", ["Chegaralarni ajratib ko'rsatadi", "Tasvirni xiralashtiradi", "Fonni kuchaytiradi", "Rangni o'zgartiradi"]),
 ("Lazer dastasini tozalash (pinhol) qanday filtr hisoblanadi?", ["Past chastotali fazoviy filtr", "Yuqori chastotali filtr", "Polosali filtr", "Fazaviy filtr"]),
 ("Sernike usulida nolinchi tartib fazasi qanchaga siljitiladi?", ["π/2 ga", "π ga", "2π ga", "π/4 ga"]),
 ("Sernike faza kontrastida zaif fazaviy obyekt qanday intensivlik beradi?", ["I ≈ 1 ± 2φ", "I ≈ φ²", "I = 1", "I ≈ 1/φ"]),
 ("Moslashtirilgan filtr qanday ifodalanadi?", ["H = G*", "H = G", "H = 1/G", "H = |G|²"]),
 ("Vander Lyugt moslashtirilgan filtrni qanday yozishni taklif etgan?", ["Furye gologrammasi sifatida", "Kompyuter xotirasida", "Fotometr bilan", "Linza sifatida"]),
 ("Birgalikdagi Furye almashtirishi korrelyatorining afzalligi nimada?", ["Oldindan tayyorlangan filtr talab qilmaydi", "Lazer kerak emas", "Faqat bir chastotada ishlaydi", "Rangli tasvir beradi"]),
 ("Teskari filtrning asosiy kamchiligi nima?", ["Shovqinga juda sezgir", "Juda qimmat", "Faqat ko'k nurda ishlaydi", "Kamchiligi yo'q"]),
 ("Viner filtri qanday ifodalanadi?", ["H*/(|H|² + Φ_n/Φ_o)", "1/H", "H²", "H*·H"]),
], prob=[
 ("Zaif fazaviy obyektda maksimal faza φ = {p} rad. Faza kontrasti usulida intensivlikning nisbiy o'zgarishini foizda toping. Simulyatsiyada tekshiring.", "%", "2*p*100", {'p': [0.05, 0.3, 0.01]}, 0.03, True),
 ("4f tizimda f = {f} mm, λ = {lam} nm. Fazoviy chastotasi {fc} mm⁻¹ dan yuqori komponentalarni to'sish uchun diafragma diametrini (mm) toping.", "mm", "2*lam*1e-6*f*fc", {'f': [100, 400, 10], 'lam': [405, 680, 1], 'fc': [5, 60, 1]}, 0.02, False),
 ("Mikroobyektiv (f = {f} mm) fokusida dasta radiusi w₀ = λf/(πw); kiruvchi dasta radiusi w = {w} mm, λ = {lam} nm. w₀ ni mikrometrlarda toping.", "mkm", "lam*1e-3*f/(Math.PI*w)", {'f': [4, 20, 1], 'w': [0.5, 3, 0.1], 'lam': [405, 680, 1]}, 0.02, False),
 ("Signal/shovqin quvvat nisbati {snr} bo'lgan chastotada |H| = {h}. Viner filtrining kuchaytirish koeffitsiyentini |H|/(|H|² + 1/SNR) toping.", "", "h/(h*h+1/snr)", {'snr': [20, 500, 10], 'h': [0.05, 0.8, 0.01]}, 0.02, False),
])

T['bob-10'] = dict(mcq=[
 ("Chiziqli tizim qanday xossaga ega?", ["Superpozitsiya xossasiga", "Faqat kuchaytirish xossasiga", "Nochiziqli to'yinishga", "Xotiraga"]),
 ("Chiziqli tizim to'liq nima bilan tavsiflanadi?", ["Impuls javobi bilan", "Faqat kirish signali bilan", "Faqat chiqish quvvati bilan", "Rangi bilan"]),
 ("Siljishga invariant tizimda superpozitsiya integrali nimaga aylanadi?", ["O'ramaga", "Ko'paytmaga", "Yig'indiga", "Hosilaga"]),
 ("Siljishga invariant tizimning xos funksiyalari qaysilar?", ["Kompleks eksponentalar", "Polinomlar", "To'g'ri burchak funksiyalari", "Logarifmlar"]),
 ("Kaskad tizimning uzatish funksiyasi qanday topiladi?", ["Bo'g'inlar uzatish funksiyalarining ko'paytmasi sifatida", "Yig'indisi sifatida", "Eng kattasi sifatida", "O'rtachasi sifatida"]),
 ("Kogerent optik tizimlar qaysi kattalikka nisbatan chiziqli?", ["Amplitudaga", "Intensivlikka", "Ekspozitsiyaga", "Hech qaysisiga"]),
 ("Erkin fazo qanday tizim?", ["Chiziqli, siljishga invariant filtr", "Nochiziqli tizim", "Faqat siljishga invariant, lekin nochiziqli", "Faqat yutuvchi tizim"]),
 ("Yupqa linza qanday tizim hisoblanadi?", ["Chiziqli, lekin siljishga invariant bo'lmagan", "Nochiziqli", "Siljishga invariant filtr", "Faqat amplitudali filtr"]),
 ("Paraksial optik tizimlar qanday tavsiflanadi?", ["ABCD (nur) matritsasi bilan", "Faqat fokus masofasi bilan", "Sindirish ko'rsatkichi bilan", "Ranglar jadvali bilan"]),
 ("Tasvir hosil bo'lishi sharti ABCD matritsasida qanday ko'rinadi?", ["B = 0", "A = 0", "C = 0", "D = 1"]),
 ("Furye almashtirishi konfiguratsiyasi (f masofa – linza – f masofa) matritsasining xossasi qanday?", ["A = D = 0", "B = 0", "C = 0", "A = D = 1"]),
 ("Gauss dastasining paraksial tizimdan o'tishi qanday qonun bilan hisoblanadi?", ["q-parametrning ABCD qonuni", "Malyus qonuni", "Bregg qonuni", "Om qonuni"]),
], prob=[
 ("Impuls javobi h(x) = rect(x/a)/a, a = {a} mm. Uzatish funksiyasining birinchi nol chastotasini mm⁻¹ da toping.", "mm⁻¹", "1/a", {'a': [0.02, 1, 0.01]}, 0.02, False),
 ("MUF lari {m1} va {m2} bo'lgan ikki tizim ketma-ket ulangan. Umumiy MUF ni toping.", "", "m1*m2", {'m1': [0.2, 0.95, 0.05], 'm2': [0.2, 0.95, 0.05]}, 0.01, False),
 ("Erkin fazoda d = {d} mm masofadan keyin f = {f} mm linza joylashgan. Tasvir linzadan qanday masofada hosil bo'ladi (mm)?", "mm", "1/(1/f-1/d)", {'d': [150, 600, 10], 'f': [50, 120, 5]}, 0.02, False),
 ("Beli w₀ = {w} mm Gauss dastasi (λ = {lam} nm) bel tekisligidagi f = {f} mm linzadan o'tadi. Yangi bel radiusini mikrometrlarda toping: w' = w₀f/√(f² + z_R²).", "mkm", "(function(){const zR=Math.PI*w*w/(lam*1e-6);return w*f/Math.sqrt(f*f+zR*zR)*1000})()", {'w': [0.5, 2, 0.1], 'lam': [405, 1064, 1], 'f': [50, 500, 10]}, 0.02, False),
])

T['bob-11'] = dict(mcq=[
 ("Fazoviy chastota nima?", ["Uzunlik birligiga to'g'ri keladigan davrlar soni, f = 1/Λ", "Vaqt birligidagi tebranishlar soni", "Yorug'lik tezligi", "Intensivlik o'zgarishi"]),
 ("Ikki o'lchamda fazoviy chastota vektori qanday yo'nalgan?", ["Panjara chiziqlariga perpendikulyar", "Panjara chiziqlariga parallel", "Doim x o'qi bo'ylab", "Tasodifiy"]),
 ("Fazoviy chastota va tarqalish yo'nalishi kosinusi qanday bog'langan?", ["α = λf_X", "α = f_X/λ", "α = λ/f_X", "α = f_X"]),
 ("Tarqaluvchi to'lqinlar uchun qanday shart bajariladi?", ["|f| ≤ 1/λ", "|f| > 1/λ", "|f| = 0", "|f| = λ"]),
 ("Lokal fazoviy chastota qanday aniqlanadi?", ["Faza gradiyenti orqali: f_l = (1/2π)∂φ/∂x", "Intensivlik maksimumi orqali", "Amplituda orqali", "Rang orqali"]),
 ("Kvadratik fazali signal (zona plastinkasi) ning lokal chastotasi qanday o'zgaradi?", ["Koordinataga chiziqli o'sadi", "O'zgarmaydi", "Kamayadi", "Kvadratik o'sadi"]),
 ("Fazo–chastota noaniqligi munosabati qanday?", ["Δx·Δf ≥ 1/(4π)", "Δx·Δf = 0", "Δx/Δf ≥ 1", "Δx + Δf ≥ 1"]),
 ("Fazo-kenglik ko'paytmasi nimani belgilaydi?", ["Signalning erkinlik darajalari sonini", "Signal quvvatini", "Signal rangini", "Signal fazasini"]),
 ("Kompyuter gologrammasining ko'rish burchagi qanday?", ["2 arcsin[λ/(2Δx)]", "λ/Δx", "2Δx/λ", "arcsin(Δx/λ)"]),
 ("Golografik polosalar chastotasi qanday ifodalanadi?", ["f_X = (sin θ_R − sin θ_O)/λ", "f_X = λ(sin θ_R + sin θ_O)", "f_X = θ_R/θ_O", "f_X = 1/λ"]),
 ("Berilgan piksellar sonida gologramma o'lchami va ko'rish burchagi o'rtasida qanday munosabat bor?", ["Murosa zarur: biri ortsa ikkinchisi kamayadi", "Ikkalasi bir vaqtda ixtiyoriy katta bo'lishi mumkin", "Ular bog'liq emas", "Har doim teng"]),
 ("Difraksiyani fazoviy chastotalar tilida qanday talqin qilish mumkin?", ["Fazoviy chastotalarning qo'shilishi", "Chastotalarning yo'qolishi", "Faqat intensivlik o'zgarishi", "Rangning o'zgarishi"]),
], prob=[
 ("Davri Λ = {L} mkm bo'lgan panjaraning fazoviy chastotasini chiziq/mm da toping.", "chiziq/mm", "1000/L", {'L': [0.5, 20, 0.1]}, 0.01, False),
 ("λ = {lam} nm, z = {z} mm uchun zona plastinkasining markazdan r = {r} mm masofadagi lokal chastotasini mm⁻¹ da toping. Simulyatsiyada tekshiring.", "mm⁻¹", "r/(lam*1e-6*z)", {'lam': [405, 680, 1], 'z': [20, 400, 5], 'r': [0.2, 5, 0.1]}, 0.02, True),
 ("Kompyuter gologrammasining piksel qadami Δx = {dx} mkm, λ = {lam} nm. Ko'rish burchagini gradusda toping.", "°", "2*Math.asin(lam*1e-3/(2*dx))*180/Math.PI", {'dx': [0.5, 10, 0.1], 'lam': [405, 680, 1]}, 0.02, False),
 ("Tayanch to'lqin θ_R = {tr}°, obyekt nuri θ_O = {to}°, λ = {lam} nm. Polosalar chastotasini chiziq/mm da toping.", "chiziq/mm", "Math.abs(Math.sin(tr*Math.PI/180)-Math.sin(to*Math.PI/180))/(lam*1e-6)", {'tr': [15, 45, 1], 'to': [-10, 10, 1], 'lam': [405, 680, 0.5]}, 0.02, False),
])

T['bob-12'] = dict(mcq=[
 ("Diskretlash matematik jihatdan nimaga teng?", ["Funksiyani taroq (comb) funksiyasiga ko'paytirishga", "Funksiyani differensiallashga", "Funksiyani integrallashga", "Funksiyani kvadratga oshirishga"]),
 ("Diskretlangan funksiya spektri qanday?", ["Dastlabki spektrning 1/X oraliqli davriy nusxalari", "Dastlabki spektrning o'zi", "Bitta chastota", "Nol"]),
 ("Uitteker–Shennon teoremasi qanday shartni beradi?", ["Polosasi B bo'lgan funksiya X ≤ 1/(2B) qadamda diskretlansa aniq tiklanadi", "X ≥ 1/B bo'lishi kerak", "Har qanday qadam yetarli", "X = B bo'lishi kerak"]),
 ("Tiklash uchun qanday interpolatsiya ishlatiladi?", ["sinc interpolatsiyasi", "Chiziqli interpolatsiya", "Kvadratik interpolatsiya", "Interpolatsiya kerak emas"]),
 ("Naykvist sharti bajarilmasa nima yuz beradi?", ["Aliasing: yuqori chastotalar soxta past chastotalarga aylanadi", "Signal kuchayadi", "Shovqin yo'qoladi", "Hech narsa o'zgarmaydi"]),
 ("Golografiyada aliasing qanday namoyon bo'ladi?", ["Soxta zonalar va soxta tasvirlar ko'rinishida", "Rang o'zgarishida", "Yorqinlik oshishida", "Tasvirning ag'darilishida"]),
 ("DFA da chastota qadami qanday?", ["Δf = 1/(NΔx)", "Δf = NΔx", "Δf = Δx/N", "Δf = 1/Δx²"]),
 ("Nima uchun DFA bilan o'rama hisoblashda nollar bilan kengaytirish zarur?", ["DFA siklik bo'lgani uchun", "Hisob tezlashishi uchun", "Rang to'g'rilanishi uchun", "Zarur emas"]),
 ("TFA hisoblashlar sonini qanday kamaytiradi?", ["N² dan N log₂N gacha", "N dan 1 gacha", "N³ dan N² gacha", "Kamaytirmaydi"]),
 ("b bitli kvantlash SNR i taxminan qanday?", ["≈ 6,02b + 1,76 dB", "≈ 3b dB", "≈ 10b dB", "≈ b² dB"]),
 ("Bir qadamli Frenel usulida tasvir pikseli qanday?", ["λz/(NΔx)", "Δx", "NΔx/λ", "λ/Δx"]),
 ("Frenel usuli qaysi masofalarda to'g'ri diskretlangan?", ["z > NΔx²/λ", "z < NΔx²/λ", "Faqat z = 0 da", "Har qanday z da"]),
], prob=[
 ("Eng yuqori fazoviy chastotasi {f} chiziq/mm bo'lgan tasvirni diskretlash uchun maksimal qadamni mikrometrlarda toping.", "mkm", "1000/(2*f)", {'f': [20, 400, 5]}, 0.01, False),
 ("Chastotasi {f} mm⁻¹ bo'lgan sinusoida Δx = {dx} mkm qadam bilan diskretlansa, namunalarda qanday chastota (mm⁻¹) ko'rinadi? Simulyatsiyada tekshiring.", "mm⁻¹", "Math.abs(f-Math.round(f/(1000/dx))*(1000/dx))", {'f': [110, 140, 1], 'dx': [5, 6, 0.1]}, 0.03, True),
 ("N = {N}, Δx = {dx} mkm. Chastota qadamini mm⁻¹ da toping.", "mm⁻¹", "1/(N*dx*1e-3)", {'N': ('list', [256, 512, 1024, 2048, 4096]), 'dx': [2, 10, 0.1]}, 0.02, False),
 ("{b} bitli kamera uchun kvantlash SNR ini dB da toping.", "dB", "6.02*b+1.76", {'b': ('list', [8, 10, 12, 14, 16])}, 0.01, False),
])

T['bob-13'] = dict(mcq=[
 ("Gologramma nimaning yozuvi?", ["Obyekt va tayanch to'lqinlar interferensiyasining", "Faqat obyekt intensivligining", "Faqat tayanch to'lqinning", "Obyekt soyasining"]),
 ("Gologrammada obyekt fazasi nimaga kodlanadi?", ["Polosalar joylashuviga", "Plastinka rangiga", "Plastinka qalinligiga", "Ekspozitsiya vaqtiga"]),
 ("Gologrammada obyekt amplitudasi nimaga kodlanadi?", ["Polosalar kontrastiga", "Polosalar yo'nalishiga", "Plastinka o'lchamiga", "Hech narsaga"]),
 ("Chiziqli yozishda qayta tiklashda nechta had hosil bo'ladi?", ["To'rtta", "Ikkita", "Bitta", "Oltita"]),
 ("Gabor gologrammasining asosiy kamchiligi nima?", ["Egizak tasvirlar bir o'qda joylashadi", "Lazer kerak emas", "Tasvir juda yorqin", "Oq yorug'likda tiklanadi"]),
 ("Gabor gologrammasi uchun obyekt qanday bo'lishi kerak?", ["Yuqori darajada shaffof", "To'liq shaffof bo'lmagan", "Faqat metall", "Faqat qora"]),
 ("Leyt–Upatniyeks gologrammasida taşuvchi chastota qanday?", ["α = sin θ/λ", "α = λ/sin θ", "α = θ·λ", "α = 1/λ"]),
 ("Hadlar ajralishi uchun umumiy holda qanday shart kerak?", ["α ≥ 3B", "α ≥ B/3", "α = 0", "α ≤ B"]),
 ("Tayanch to'lqin juda kuchli bo'lsa qanday shart yetarli?", ["α ≥ B", "α ≥ 3B", "α ≥ 10B", "α = 0"]),
 ("Gologrammadagi eng yuqori chastota qanday?", ["α + B", "α − B", "B", "2α"]),
 ("Gologramma yozish geometriyalari qaysilar?", ["Frenel, Fraungofer, Furye, linzasiz Furye va tasvir tekisligidagi", "Faqat Frenel", "Faqat Furye", "Faqat Gabor"]),
 ("Gologramma yozishda barqarorlikka nima uchun yuqori talab qo'yiladi?", ["Ekspozitsiya davomida polosalar siljisa kontrast pasayadi", "Plastinka sinib ketmasligi uchun", "Lazer qizimasligi uchun", "Talab qo'yilmaydi"]),
], prob=[
 ("Tayanch to'lqin λ = {lam} nm da θ = {th}° burchak ostida tushadi, obyekt to'lqini normal. Taşuvchi fazoviy chastotani mm⁻¹ da toping.", "mm⁻¹", "Math.sin(th*Math.PI/180)/(lam*1e-6)", {'lam': [405, 680, 0.5], 'th': [5, 45, 1]}, 0.02, False),
 ("Obyekt spektri B = {B} mm⁻¹ bilan cheklangan, λ = {lam} nm. Umumiy holda (α ≥ 3B) minimal tayanch burchagini gradusda toping. Simulyatsiyada tekshiring.", "°", "Math.asin(3*B*lam*1e-6)*180/Math.PI", {'B': [50, 400, 10], 'lam': [405, 680, 0.5]}, 0.02, True),
 ("Lazer quvvati {P} mVt, plastinka sezgirligi {S} mkJ/sm², plastinka yuzasi {A} sm² va unga lazer quvvatining {fr} % i tushadi. Ekspozitsiya vaqtini sekundlarda toping.", "s", "S/(P*1000*fr/100/A)", {'P': [5, 100, 5], 'S': [50, 300, 10], 'A': [50, 400, 10], 'fr': [10, 50, 5]}, 0.02, False),
 ("Yozish vaqtida plastinka δ = {d} nm ga siljidi. Dastalar orasidagi burchak {th}°, λ = {lam} nm. Siljish polosalar davrining qancha ulushiga teng?", "", "d/(lam/(2*Math.sin(th*Math.PI/360)))", {'d': [10, 150, 5], 'th': [20, 90, 5], 'lam': [405, 680, 0.5]}, 0.02, False),
])

T['bob-14'] = dict(mcq=[
 ("Gologramma tayanch to'lqin bilan yoritilganda qanday tasvir hosil bo'ladi?", ["Obyekt to'lqinining nusxasi — mavhum, ortoskopik tasvir", "Faqat haqiqiy psevdoskopik tasvir", "Hech qanday tasvir", "Faqat nolinchi tartib"]),
 ("Qo'shma tayanch to'lqin bilan yoritilganda qanday tasvir hosil bo'ladi?", ["Haqiqiy, psevdoskopik tasvir", "Mavhum, ortoskopik tasvir", "Kattalashgan mavhum tasvir", "Hech qanday tasvir"]),
 ("Psevdoskopik tasvirning xususiyati nima?", ["Chuqurligi teskari", "Rangi teskari", "Kattaligi ikki baravar", "Faqat qora-oq"]),
 ("Ikki bosqichli H1–H2 usuli nima uchun ishlatiladi?", ["Ortoskopik, tasvir tekisligiga yaqin gologramma olish uchun", "Gologrammani o'chirish uchun", "Lazer quvvatini oshirish uchun", "Rangni o'zgartirish uchun"]),
 ("Bo'ylama kattalashtirish ko'ndalang kattalashtirish bilan qanday bog'langan?", ["M_a = (λ₁/λ₂)·M_t²", "M_a = M_t", "M_a = 1/M_t", "M_a = λ₂/λ₁"]),
 ("Tasvir qachon aberratsiyasiz bo'ladi?", ["Faqat B = R yoki B = R* bo'lganda", "Har doim", "Faqat oq yorug'likda", "Hech qachon"]),
 ("Yupqa gologramma oq yorug'likda yoritilsa nima bo'ladi?", ["Rangli surtilish yuz beradi", "Tasvir aniq va bir rangli bo'ladi", "Tasvir yo'qoladi", "Tasvir qora bo'ladi"]),
 ("Yupqa amplitudali gologrammaning maksimal samaradorligi qancha?", ["6,25 %", "33,8 %", "100 %", "50 %"]),
 ("Hajmli fazaviy gologrammaning nazariy maksimal samaradorligi qancha?", ["100 %", "6,25 %", "33,8 %", "7,2 %"]),
 ("Hajmli amplitudali gologrammalar samaradorligi qanday oraliqda?", ["3,7–7,2 %", "33,8–100 %", "50–60 %", "0,1–0,5 %"]),
 ("Tasvir sifatini qaysi omillar pasaytiradi?", ["Material MUF i, nochiziqlilik, donadorlik shovqini va spekl", "Faqat lazer rangi", "Faqat plastinka o'lchami", "Hech qanday omil"]),
 ("Spekl donachasining taxminiy o'lchami qanday?", ["~λz/D", "~D/λ", "~λD", "~z/D"]),
], prob=[
 ("Gologramma yassi tayanch to'lqin bilan λ₁ = {l1} nm da yozilgan, obyekt nuqtasi z_o = −{zo} mm da. U λ₂ = {l2} nm yassi to'lqin bilan tiklanadi. Asosiy tasvir masofasini (ishorasi bilan, mm) toping. Simulyatsiyada tekshiring.", "mm", "-zo*l1/l2", {'l1': [450, 560, 0.5], 'zo': [50, 400, 10], 'l2': [580, 680, 0.5]}, 0.02, True),
 ("Tayanch manba z_r = −{zr} mm da, obyekt z_o = −{zo} mm da, tiklovchi manba z_p = −{zp} mm da; to'lqin uzunligi o'zgarmagan. Asosiy tasvir masofasini (ishorasi bilan, mm) toping: 1/z_i = 1/z_p − 1/z_r + 1/z_o.", "mm", "1/(-1/zp+1/zr-1/zo)", {'zr': [300, 800, 50], 'zo': [100, 250, 10], 'zp': [900, 2000, 100]}, 0.02, False),
 ("Yupqa fazaviy gologrammaga {P} mVt quvvatli dasta tushadi. Tasvirga maksimal qancha quvvat (mVt) o'tishi mumkin?", "mVt", "0.338*P", {'P': [5, 200, 5]}, 0.02, False),
 ("Gologramma diametri D = {D} sm, tasvir z = {z} sm masofada, λ = {lam} nm. Spekl donachalarining taxminiy o'lchamini (λz/D) mikrometrlarda toping.", "mkm", "lam*1e-3*z/D", {'D': [1, 10, 0.5], 'z': [10, 100, 5], 'lam': [405, 680, 1]}, 0.02, False),
])

T['bob-15'] = dict(mcq=[
 ("O'tkazuvchi gologrammada dastalar yozuv muhitiga qanday tushadi?", ["Bir tomondan", "Qarama-qarshi tomonlardan", "Faqat yon tomondan", "Faqat normal bo'ylab"]),
 ("Qaytaruvchi gologrammada tasvir qanday kuzatiladi?", ["Qaytgan yorug'likda", "O'tgan yorug'likda", "Faqat qorong'ida", "Faqat lazer bilan"]),
 ("O'tkazuvchi gologrammada interferension tekisliklar sirtga nisbatan qanday joylashadi?", ["Deyarli perpendikulyar", "Deyarli parallel", "45° ostida har doim", "Tasodifiy"]),
 ("Qaytaruvchi gologrammada tekisliklar davri taxminan qancha?", ["λ/(2n)", "λ·n", "2λ/n", "λ/n²"]),
 ("Qaytaruvchi gologrammaning spektral tanlovchanligi qanday?", ["Kuchli: Δλ/λ ~ Λ/d", "Zaif", "Yo'q", "Faqat infraqizilda"]),
 ("Nima uchun qaytaruvchi gologramma oq yorug'likda monoxromatik tasvir beradi?", ["Kuchli spektral tanlovchanligi tufayli faqat Bregg shartiga mos to'lqin qaytadi", "U faqat bitta rangli bo'yoq bilan bo'yalgan", "Oq yorug'lik unga tushmaydi", "U lazer bilan yoritiladi"]),
 ("Kamalak gologrammasi nimani rang bilan almashtiradi?", ["Vertikal parallaksni", "Gorizontal parallaksni", "Yorqinlikni", "Kontrastni"]),
 ("Denisyuk gologrammasi qaysi g'oyaning golografik rivoji?", ["Lippman interferension fotografiyasi", "Stereoskopiya", "Anaglif", "Kamera obskura"]),
 ("Emulsiya qisqarsa qaytaruvchi gologramma rangi qanday siljiydi?", ["Qisqa to'lqinlar tomon", "Uzun to'lqinlar tomon", "O'zgarmaydi", "Oq rangga aylanadi"]),
 ("Zamonaviy to'liq rangli analog gologrammalar asosan qaysi turga mansub?", ["Qaytaruvchi", "O'tkazuvchi yupqa", "Kamalak", "Gabor"]),
 ("Bosma gologrammalar qaysi gologramma turini ommaviy ishlab chiqarishga yo'l ochdi?", ["Kamalak gologrammasini", "Denisyuk gologrammasini", "Raqamli gologrammani", "Lippman fotografiyasini"]),
 ("Emulsiya ichida dastalar ψ burchak ostida uchrashsa tekisliklar davri qanday?", ["Λ = λ/[2n sin(ψ/2)]", "Λ = λn/2", "Λ = 2nλ sin ψ", "Λ = λ/ψ"]),
], prob=[
 ("Dastalar emulsiya ichida ψ = {psi}° burchak ostida uchrashadi, λ = {lam} nm, n = {n}. Tekisliklar davrini nanometrlarda toping. Simulyatsiyada tekshiring.", "nm", "lam/(2*n*Math.sin(psi*Math.PI/360))", {'psi': [20, 170, 5], 'lam': [405, 680, 0.5], 'n': [1.45, 1.65, 0.01]}, 0.02, True),
 ("Qarama-qarshi yo'nalgan dastalar uchun (λ = {lam} nm, n = {n}) qalinligi {d} mkm emulsiyadagi qatlamlar sonini toping.", "", "d*1000/(lam/(2*n))", {'lam': [405, 680, 1], 'n': [1.45, 1.65, 0.01], 'd': [4, 20, 1]}, 0.03, False),
 ("Qaytaruvchi gologramma uchun (λ = {lam} nm, n = {n}, d = {d} mkm) spektral kenglikni Δλ ≈ λ²/(2nd) bo'yicha nanometrlarda baholang.", "nm", "lam*lam/(2*n*d*1000)", {'lam': [405, 680, 1], 'n': [1.45, 1.65, 0.01], 'd': [4, 20, 1]}, 0.02, False),
 ("Qaytaruvchi gologramma {lam} nm da yozilgan. Emulsiya qalinligi {s} % ga bo'kdi. Qayta tiklash to'lqin uzunligini nm da toping.", "nm", "lam*(1+s/100)", {'lam': [450, 640, 1], 's': [1, 10, 0.5]}, 0.01, False),
])

T['bob-16'] = dict(mcq=[
 ("Gologramma qachon qalin (Bregg rejimi) hisoblanadi?", ["Q = 2πλ₀d/(nΛ²) > 2π bo'lganda", "Q < 1 bo'lganda", "d < λ bo'lganda", "Har doim"]),
 ("Bregg sharti qaysi?", ["2nΛ sin θ_B = λ₀", "nΛ = 2λ₀", "Λ sin θ = 2nλ", "sin θ_B = nΛ"]),
 ("Bregg sharti fizik jihatdan nimani anglatadi?", ["Qatlamlardan qaytgan to'lqinlarning sinfazali qo'shilish shartini", "Yorug'lik yutilish shartini", "To'liq ichki qaytish shartini", "Polyarizatsiya shartini"]),
 ("Bregg shartining vektor ko'rinishi qanday?", ["k_i = k_p ± K", "k_i = K", "k_i · K = 0", "k_i = 2k_p"]),
 ("Yozishda ishlatilgan to'lqinlar Bregg shartini qanday qanoatlantiradi?", ["Avtomatik ravishda", "Faqat maxsus sozlashda", "Hech qachon", "Faqat qizil nurda"]),
 ("Qalin gologrammada qo'shma tasvirga nima bo'ladi?", ["Bostiriladi", "Kuchayadi", "Asosiy tasvir bilan qo'shilib ketadi", "Rangli bo'ladi"]),
 ("Kogelnik nazariyasiga ko'ra o'tkazuvchi yo'qotishsiz fazaviy panjara samaradorligi Bregg shartida qanday?", ["sin²ν", "tanh²ν", "ν²", "cos²ν"]),
 ("Qaytaruvchi yo'qotishsiz fazaviy panjara samaradorligi Bregg shartida qanday?", ["tanh²ν", "sin²ν", "1 − ν", "ν/2"]),
 ("Amplitudali hajmli panjaralar samaradorligi qanday cheklangan?", ["3,7 % va 7,2 % bilan", "33,8 % bilan", "100 % bilan", "6,25 % bilan"]),
 ("Burchak va spektral tanlovchanlik qanday tartibda?", ["Λ/d", "d/Λ", "Λ·d", "1/(Λd)"]),
 ("Qalinlik ortgan sari tanlovchanlik qanday o'zgaradi?", ["Kuchayadi (egri chiziq torayadi)", "Kamayadi", "O'zgarmaydi", "Yo'qoladi"]),
 ("Hajmli gologrammalarning yuqori tanlovchanligi nima uchun asos bo'ladi?", ["Multiplekslash, golografik xotira va golografik optik elementlar uchun", "Faqat bosma gologrammalar uchun", "Stereoskopiya uchun", "Fotografiya uchun"]),
], prob=[
 ("d = {d} mkm, n = {n}, Λ = {L} mkm, λ₀ = {lam} nm uchun Q parametrini toping.", "", "2*Math.PI*lam*1e-3*d/(n*L*L)", {'d': [5, 40, 1], 'n': [1.45, 1.65, 0.01], 'L': [0.3, 2, 0.05], 'lam': [405, 680, 1]}, 0.02, False),
 ("Panjara davri Λ = {L} mkm, n = {n}, λ₀ = {lam} nm. Muhit ichidagi Bregg burchagini gradusda toping. Simulyatsiyada tekshiring.", "°", "Math.asin(lam*1e-3/(2*n*L))*180/Math.PI", {'L': [0.3, 1.5, 0.01], 'n': [1.45, 1.65, 0.01], 'lam': [405, 680, 1]}, 0.02, True),
 ("Qiyalanmagan o'tkazuvchi panjara: d = {d} mkm, λ₀ = {lam} nm, muhit ichidagi tushish burchagi {th}°. 100 % samaradorlik uchun n₁ ni toping.", "", "lam*1e-3*Math.cos(th*Math.PI/180)/(2*d)", {'d': [5, 40, 1], 'lam': [405, 680, 1], 'th': [5, 40, 1]}, 0.02, False),
 ("Qaytaruvchi panjara: d = {d} mkm, λ₀ = {lam} nm, normal tushish, n₁ = {n1}. Bregg shartidagi samaradorlikni foizda toping.", "%", "Math.tanh(Math.PI*n1*d/(lam*1e-3))**2*100", {'d': [5, 40, 1], 'lam': [405, 680, 1], 'n1': [0.002, 0.02, 0.001]}, 0.02, False),
])

T['bob-17'] = dict(mcq=[
 ("Golografik materialga qo'yiladigan asosiy talablar qaysilar?", ["Yuqori ajrata olish qobiliyati, yetarli sezgirlik, chiziqlilik, past shovqin, yuqori samaradorlik", "Faqat arzonlik", "Faqat katta o'lcham", "Faqat qora rang"]),
 ("Ajrata olish qobiliyati va sezgirlik o'rtasida qanday munosabat bor?", ["Murosa: biri ortsa ikkinchisi odatda kamayadi", "Ikkalasi doim birga ortadi", "Bog'liq emas", "Ikkalasi doim teng"]),
 ("Eng sezgir va universal golografik material qaysi?", ["Kumush galogenidli emulsiyalar", "Fotorezistlar", "Bixromatlangan jelatina", "Fototermoplastiklar"]),
 ("Kumush galogenidli gologramma oqartirilgandan keyin qanday gologrammaga aylanadi?", ["Fazaviy gologrammaga", "Amplitudali gologrammaga", "Kamalak gologrammasiga", "Raqamli gologrammaga"]),
 ("Bixromatlangan jelatinaning afzalliklari qaysilar?", ["Katta modulyatsiya (n₁ ≈ 0,08 gacha), juda past shovqin va yuqori samaradorlik", "Yuqori sezgirlik", "Namlikka chidamlilik", "Qayta yozish imkoniyati"]),
 ("Bixromatlangan jelatinaning kamchiligi nima?", ["Sezgirligi past va namlikka sezgir", "Shovqini juda katta", "Samaradorligi past", "Faqat amplitudali gologramma beradi"]),
 ("Fotopolimerlarda panjara qanday hosil bo'ladi?", ["Polimerlanish va monomer diffuziyasi orqali", "Kumush donachalari hosil bo'lishi orqali", "Zaryad ko'chishi orqali", "Sirt erishi orqali"]),
 ("Fotopolimerlarning ommaviy ishlab chiqarish uchun qulayligi nimada?", ["Quruq ishlov beriladi", "Juda sezgir", "Qayta yoziladi", "Qorong'ida ishlanadi"]),
 ("Fotorezistlar qanday gologrammalar uchun ishlatiladi?", ["Sirt rel'efli gologrammalar (bosma masterlar, CGH litografiyasi)", "Faqat hajmli gologrammalar", "Faqat raqamli gologrammalar", "Lippman fotografiyasi"]),
 ("Fotorefraktiv materiallarda gologramma qanday hosil bo'ladi?", ["Zaryad ko'chishi va elektrooptik effekt orqali", "Kimyoviy ochiltirish orqali", "Polimerlanish orqali", "Bug'lanish orqali"]),
 ("Qayta yoziladigan rel'efli gologrammalarni qaysi material beradi?", ["Fototermoplastiklar", "Kumush galogenid", "Bixromatlangan jelatina", "Oddiy qog'oz"]),
 ("Raqamli golografiyada yozuv va dinamik ko'rsatish vositalari qaysilar?", ["CCD/CMOS sensorlar va SLM lar", "Fotoplyonka va proyektor", "Magnit disk va printer", "Qog'oz va bo'yoq"]),
], prob=[
 ("Plastinka sezgirligi {S} mkJ/sm², yoritilganlik {I} mkVt/sm². Ekspozitsiya vaqtini sekundlarda toping. Simulyatsiyada tekshiring.", "s", "S/I", {'S': [50, 500, 10], 'I': [5, 100, 5]}, 0.02, True),
 ("Fotopolimer sezgirligi {S} mJ/sm²; {P} mVt lazer dastasi {a} × {a} sm² yuzaga bir tekis yoyilgan. Ekspozitsiya vaqtini sekundlarda toping.", "s", "S/(P/(a*a))", {'S': [5, 50, 1], 'P': [20, 300, 10], 'a': [5, 30, 1]}, 0.02, False),
 ("Qalinligi {d} mkm fotopolimerda qaytaruvchi panjara uchun η = {eta} % samaradorlikka erishish uchun qanday n₁ kerak (λ = {lam} nm, normal tushish)?", "", "Math.atanh(Math.sqrt(eta/100))*lam*1e-3/(Math.PI*d)", {'d': [8, 30, 1], 'eta': [60, 98, 1], 'lam': [405, 680, 1]}, 0.02, False),
 ("Qaytaruvchi gologramma {l1} nm da yozilgan va {l2} nm da tiklanmoqda. Qatlam qalinligi necha foizga o'zgargan (bo'kish musbat)?", "%", "(l2/l1-1)*100", {'l1': [450, 540, 1], 'l2': [545, 640, 1]}, 0.02, False),
])

T['bob-18'] = dict(mcq=[
 ("Raqamli golografiyada qayta tiklash qanday bajariladi?", ["Difraksiya integralini sonli hisoblash orqali", "Plastinkani lazer bilan yoritib", "Kimyoviy ochiltirish orqali", "Faqat ko'z bilan"]),
 ("Raqamli golografiyaning klassik golografiyaga nisbatan asosiy afzalligi nima?", ["Obyekt to'lqinining amplitudasi ham, fazasi ham miqdoriy olinadi", "Lazer kerak emas", "Rangli tasvir doim olinadi", "Sensor kerak emas"]),
 ("Sensorning piksel qadami nimani cheklaydi?", ["Obyekt va tayanch to'lqinlar orasidagi maksimal burchakni θ_max ≈ λ/(2Δx)", "Lazer quvvatini", "Obyekt rangini", "Hech narsani"]),
 ("Tipik sensorlarda θ_max qanday tartibda?", ["Bir necha gradus", "Bir necha o'n gradus", "90° ga yaqin", "0,001°"]),
 ("O'qdagi raqamli golografiyaning kamchiligi nima?", ["DC hadi va egizak tasvir ustma-ust tushadi", "Sensor polosasidan to'liq foydalanmaydi", "Faqat bitta kadr yetarli", "Kamchiligi yo'q"]),
 ("O'qdan tashqari sxemaning kamchiligi nima?", ["Sensor polosasining faqat bir qismidan foydalanadi", "Tasvirni ajratib bo'lmaydi", "Bir nechta kadr shart", "Faza olinmaydi"]),
 ("Faza siljitishli raqamli golografiyada odatda nechta gologramma yoziladi?", ["Kamida uchta, odatda to'rtta", "Bitta", "O'nta", "Yuzta"]),
 ("To'rt qadamli usulda obyekt fazasi qanday topiladi?", ["φ = atan2(I₂ − I₄, I₁ − I₃)", "φ = I₁ + I₂", "φ = I₁/I₃", "φ = √(I₂I₄)"]),
 ("Faza siljitish usulining afzalligi nimada?", ["DC hadi va egizak tasvirsiz kompleks maydon algebraik tiklanadi", "Bitta kadr yetarli", "Lazer kerak emas", "Faqat amplitudani beradi"]),
 ("Raqamli golografik mikroskopiya nimaga imkon beradi?", ["Shaffof biologik namunalarni bo'yamasdan nanometr sezgirlik bilan o'rganishga", "Faqat rangli rasm olishga", "Faqat makroobyektlarni suratga olishga", "Rentgen tasvir olishga"]),
 ("Raqamli golografik interferometriyada deformatsiya qanday topiladi?", ["Ikki holat fazalari ayirmasidan", "Intensivliklar yig'indisidan", "Faqat bitta gologrammadan", "Rang o'zgarishidan"]),
 ("Ikki to'lqin uzunlikli profilometriyada sintetik to'lqin uzunligi qanday?", ["Λ_s = λ₁λ₂/|λ₂ − λ₁|", "Λ_s = λ₁ + λ₂", "Λ_s = |λ₁ − λ₂|", "Λ_s = λ₁λ₂"]),
], prob=[
 ("Sensor piksel qadami {dx} mkm, λ = {lam} nm. Obyekt va tayanch to'lqinlar orasidagi maksimal burchakni gradusda toping (θ_max ≈ λ/2Δx).", "°", "lam*1e-3/(2*dx)*180/Math.PI", {'dx': [1.5, 10, 0.05], 'lam': [405, 680, 1]}, 0.02, False),
 ("To'rt qadamli PSDH da pikseldagi intensivliklar: I₁ = {a}; I₂ = {b}; I₃ = {c}; I₄ = {d}. Obyekt fazasini radianlarda toping. Simulyatsiyada tekshiring.", "rad", "Math.atan2(b-d,a-c)", {'a': [2, 3, 0.1], 'b': [2.2, 3.2, 0.1], 'c': [0.4, 1.2, 0.1], 'd': [0.3, 1, 0.1]}, 0.02, True),
 ("O'tkazuvchi DGM: Δn = {dn}, λ = {lam} nm, o'lchangan faza {ph} rad. Namuna qalinligini mikrometrlarda toping.", "mkm", "ph*lam*1e-3/(2*Math.PI*dn)", {'dn': [0.02, 0.1, 0.005], 'lam': [405, 680, 1], 'ph': [0.5, 6, 0.1]}, 0.02, False),
 ("Ikki to'lqin uzunlikli profilometriya: λ₁ = {l1} nm, λ₂ = {l2} nm. Sintetik to'lqin uzunligini mikrometrlarda toping.", "mkm", "l1*l2/Math.abs(l2-l1)/1000", {'l1': [520, 640, 0.5], 'l2': [645, 670, 0.5]}, 0.02, False),
])

T['bob-19'] = dict(mcq=[
 ("Raqamli qayta tiklash qaysi bosqichlardan iborat?", ["Oldindan ishlov, tasvir hadini ajratish, tayanch nusxasiga ko'paytirish, sonli tarqatish va keyingi ishlov", "Faqat FFT", "Faqat filtrlash", "Faqat chop etish"]),
 ("Diskret Frenel almashtirishi qanday bajariladi?", ["Bitta TFA bilan", "Uchta TFA bilan", "TFA siz", "Faqat qo'lda"]),
 ("Frenel tiklashida tasvir pikseli qanday?", ["λd/(NΔx)", "Δx", "NΔx", "λ/Δx"]),
 ("O'rama va burchak spektri usullarida tasvir pikseli qanday?", ["Gologramma pikseliga teng", "λd/(NΔx)", "Masofaga proporsional", "Ikki baravar katta"]),
 ("Burchak spektri usuli qaysi masofalar uchun aniq?", ["Qisqa masofalar uchun", "Faqat cheksiz masofalar uchun", "Faqat 1 m dan katta masofalarda", "Hech qaysi"]),
 ("O'qdan tashqari gologrammada nolinchi tartib va egizak tasvir qanday ajratiladi?", ["Spektral filtrlash bilan", "Ko'z bilan", "Rang filtri bilan", "Ajratib bo'lmaydi"]),
 ("O'qdagi gologrammada egizak tasvirni yo'qotish uchun nima qo'llaniladi?", ["Faza siljitish yoki iterativ fazani tiklash", "Faqat filtrlash", "Lazer quvvatini oshirish", "Kattaroq sensor"]),
 ("Sonli fokuslashning mohiyati nima?", ["Bitta gologrammadan turli masofalardagi tasvirlar hisoblanadi", "Obyektiv mexanik siljitiladi", "Bir nechta kamera ishlatiladi", "Lazer to'lqin uzunligi o'zgartiriladi"]),
 ("Avtofokus qanday bajariladi?", ["Aniqlik mezonining ekstremumi bo'yicha", "Tasodifiy masofa tanlab", "Faqat eng katta masofada", "Avtofokus mumkin emas"]),
 ("Tiklangan faza qanday oraliqqa o'ralgan?", ["(−π, π]", "[0, 1]", "(−∞, ∞)", "[0, 360]"]),
 ("Fazani yoyish usullari qanday guruhlarga bo'linadi?", ["Yo'lga bog'liq va yo'lga bog'liq bo'lmagan", "Qizil va yashil", "Chiziqli va doiraviy", "Yupqa va qalin"]),
 ("Aberratsion fazalar qanday kompensatsiyalanadi?", ["Raqamli tayanch nusxasi, fondan moslashtirish yoki tayanch gologramma yordamida", "Faqat yangi linza qo'yib", "Kompensatsiya mumkin emas", "Sensorni sovutib"]),
], prob=[
 ("λ = {lam} nm, N = {N}, Δx = {dx} mkm, d = {d} mm. Frenel tiklashidagi tasvir pikselini mikrometrlarda toping.", "mkm", "lam*1e-6*d/(N*dx*1e-3)*1000", {'lam': [405, 680, 1], 'N': ('list', [512, 1024, 2048, 4096]), 'dx': [2, 8, 0.05], 'd': [50, 500, 10]}, 0.02, False),
 ("N = {N}, Δx = {dx} mkm, λ = {lam} nm. Frenel usuli to'g'ri diskretlangan bo'ladigan minimal masofani (z_c = NΔx²/λ) millimetrlarda toping.", "mm", "N*(dx*1e-3)**2/(lam*1e-6)", {'N': ('list', [512, 1024, 2048, 4096]), 'dx': [2, 8, 0.05], 'lam': [405, 680, 1]}, 0.02, False),
 ("O'qdan tashqari gologrammada Δx = {dx} mkm, tayanch to'lqin θ = {th}° burchak ostida, λ = {lam} nm. Taşuvchi chastotaning TFA massividagi (N = {N}) indeksini spektr markazidan hisoblab toping.", "", "Math.sin(th*Math.PI/180)/(lam*1e-6)*N*dx*1e-3", {'dx': [2, 6, 0.05], 'th': [1, 4, 0.1], 'lam': [405, 680, 1], 'N': ('list', [512, 1024, 2048])}, 0.02, False),
 ("Simulyatsiyadagi raqamli gologramma sensordan qanday masofada joylashgan obyektdan yozilgan? Tasvir aniq bo'ladigan masofani millimetrlarda toping (u har bir talaba uchun alohida). Simulyatsiyada tekshiring.", "mm", "SIM19()", {}, 0.05, True),
])

T['bob-20'] = dict(mcq=[
 ("CGH nima?", ["Kompyuterda hisoblanib, tasviri optik usulda tiklanadigan gologramma", "Kamera bilan olingan fotosurat", "Stereojuftlik", "Lazer turi"]),
 ("CGH hosil qilish qaysi bosqichlardan iborat?", ["Hisoblash, kodlash va uzatish (yozish yoki SLM da ko'rsatish)", "Faqat chop etish", "Faqat suratga olish", "Faqat kimyoviy ishlov"]),
 ("CGH ning ko'rish burchagi nima bilan belgilanadi?", ["Piksel qadami bilan: θ_view ≈ 2 arcsin[λ/(2Δx)]", "Gologramma rangi bilan", "Kompyuter tezligi bilan", "Ekran yorqinligi bilan"]),
 ("O'nlab gradusli ko'rish burchagi uchun piksel qadami taxminan qancha bo'lishi kerak?", ["Taxminan 1 mkm", "Taxminan 100 mkm", "Taxminan 1 mm", "Taxminan 10 mkm"]),
 ("FKK (fazo-kenglik ko'paytmasi) muammosi nimadan iborat?", ["Katta o'lcham va keng ko'rish burchagi milliardlab piksel talab qiladi", "Kompyuter xotirasi yetarli emas", "Ranglar kam", "Lazer qimmat"]),
 ("HPO CGH ning afzalligi va kamchiligi nima?", ["Hisoblashni kamaytiradi, ammo vertikal akkomodatsiyani yo'qotadi", "Hisoblashni oshiradi", "Rangni yo'qotadi", "Kamchiligi yo'q"]),
 ("Obyekt maydonini hisoblash usullari qaysilar?", ["Nuqtaviy manbalar, qatlamlar, ko'pburchaklar, ko'p nuqtai nazarli tasvirlar", "Faqat nurlar kuzatuvi", "Faqat fotografiya", "Faqat matn"]),
 ("Hisoblashni tezlashtirish usullari qaysilar?", ["Qidiruv jadvallari (LUT), to'lqin frontini yozish tekisligi va grafik protsessorlar", "Faqat kattaroq monitor", "Faqat lazer quvvatini oshirish", "Tezlashtirib bo'lmaydi"]),
 ("Fazaviy CGH ning afzalligi nimada?", ["Yuqori samaradorlikka ega va qo'shma tasvir bermaydi", "Faqat oq-qora tasvir beradi", "Juda arzon", "Lazersiz ishlaydi"]),
 ("Gerchberg–Saxton algoritmi nima uchun ishlatiladi?", ["Faqat fazali gologrammani iterativ hisoblash uchun", "Lazer sovutish uchun", "Rasmni siqish uchun", "Stereojuftlik yaratish uchun"]),
 ("Statik CGH lar qanday tayyorlanadi?", ["Lazer va elektron nurli litografiya bilan", "Faqat qo'lda chizib", "Fotoplyonkaga suratga olib", "3D printerda"]),
 ("Ikki fazali kodlashda kompleks qiymat qanday ifodalanadi?", ["Ikki birlik amplitudali fazor yig'indisining yarmi sifatida", "Bitta fazor sifatida", "Faqat amplituda sifatida", "Faqat intensivlik sifatida"]),
], prob=[
 ("Piksel qadami {dx} mkm bo'lgan CGH ning λ = {lam} nm dagi ko'rish burchagini gradusda toping.", "°", "2*Math.asin(lam*1e-3/(2*dx))*180/Math.PI", {'dx': [0.6, 8, 0.1], 'lam': [405, 680, 1]}, 0.02, False),
 ("Kvadrat CGH λ = {lam} nm da {th}° ko'rish burchagini ta'minlashi kerak. Piksel qadamini mikrometrlarda toping.", "mkm", "lam*1e-3/(2*Math.sin(th*Math.PI/360))", {'lam': [405, 680, 1], 'th': [5, 60, 1]}, 0.02, False),
 ("Nuqtaviy usul: {nx} × {ny} pikselli gologramma va {P} ming nuqta. Sekundiga {fps} kadr uchun sekundiga nechta sferik to'lqin qiymati hisoblanishi kerak? Javobni 10¹² birliklarda yozing.", "·10¹²", "nx*ny*P*1000*fps/1e12", {'nx': ('list', [1280, 1920, 3840]), 'ny': ('list', [720, 1080, 2160]), 'P': [10, 100, 5], 'fps': ('list', [24, 30, 60])}, 0.02, False),
 ("Ikki fazali kodlash: kompleks qiymat A·e^(jφ), A = {A}, φ = {ph} rad. θ₁ = φ + arccos A ni radianlarda toping.", "rad", "ph+Math.acos(A)", {'A': [0.1, 0.95, 0.05], 'ph': [0.2, 2.5, 0.1]}, 0.02, False),
])

T['bob-21'] = dict(mcq=[
 ("Inson chuqurlikni qanday fizik belgilar orqali idrok etadi?", ["Akkomodatsiya, vergensiya, harakat parallaksi va binokulyar disparitet", "Faqat rang", "Faqat yorqinlik", "Faqat tovush"]),
 ("Psixologik chuqurlik belgilariga qaysilar kiradi?", ["Perspektiva, okklyuziya, soya, tekstura", "Akkomodatsiya va vergensiya", "Faqat disparitet", "Faqat harakat parallaksi"]),
 ("Vergensiya–akkomodatsiya ziddiyati qaysi displeylarga xos?", ["Stereoskopik displeylarga", "Golografik displeylarga", "Real obyektlarga", "Hech qaysisiga"]),
 ("Nima uchun golografik displey vergensiya–akkomodatsiya ziddiyatidan xoli?", ["U to'lqin frontini tiklaydi", "U ko'zoynak talab qiladi", "U faqat 2D tasvir beradi", "U juda yorqin"]),
 ("Dinamik golografik displeyning asosiy elementi qaysi?", ["SLM (fazoviy yorug'lik modulyatori)", "Kineskop", "Proyektor lampasi", "Qog'oz ekran"]),
 ("Mavjud SLM larning 2–4 mkm piksellari ko'rish burchagini qanday cheklaydi?", ["10° dan kam qiymat bilan", "90° gacha", "Cheklamaydi", "1′ bilan"]),
 ("Golografik proyeksiya va golografik displeyning farqi nimada?", ["Proyeksiyada tasvir ekranga fokuslanadi, displeyda mavhum 3D tasvir kuzatiladi", "Farqi yo'q", "Proyeksiya faqat rangli", "Displey faqat oq-qora"]),
 ("SeeReal yondashuvining asosiy g'oyasi qaysi?", ["Ko'rish oynasi: gologramma faqat ko'z qorachig'i atrofidagi kichik sohaga hisoblanadi", "Juda ko'p proyektorlar", "Aylanuvchi ekran", "Anaglif ko'zoynak"]),
 ("Raqamli golografik printerlar gologrammani qanday yozadi?", ["Hogellar bo'yicha", "Butun yuzani bir zarbada", "Faqat matn ko'rinishida", "Magnit usulda"]),
 ("XR tizimlarida golografik to'lqin o'tkazgichlar qanday vazifa bajaradi?", ["Yupqa optik kombinator", "Batareya", "Protsessor", "Kamera"]),
 ("Ko'z yaqinidagi golografik displeyda ko'rish maydoni va ko'z oynasi ko'paytmasi qanday cheklangan?", ["w·Δθ ≈ Nλ", "w·Δθ ≈ λ/N", "w + Δθ = N", "Cheklanmagan"]),
 ("To'liq ichki qaytish sharti (shisha–havo) qanday?", ["θ > arcsin(1/n)", "θ < arcsin(1/n)", "θ = 0", "θ = 90° har doim"]),
], prob=[
 ("SLM piksel qadami {dx} mkm, λ = {lam} nm. Ko'rish burchagini θ_view = 2 arcsin[λ/(2Δx)] bo'yicha gradusda toping. Simulyatsiyada tekshiring.", "°", "2*Math.asin(lam*1e-3/(2*dx))*180/Math.PI", {'dx': [2, 20, 0.1], 'lam': [405, 680, 1]}, 0.02, True),
 ("Ko'rish oynasi yondashuvi: Δx = {dx} mkm, d = {d} m, λ = {lam} nm. Ko'rish oynasi o'lchamini millimetrlarda toping.", "mm", "lam*1e-6*d*1000/(dx*1e-3)", {'dx': [5, 40, 1], 'd': [0.5, 3, 0.1], 'lam': [405, 680, 1]}, 0.02, False),
 ("Ko'zga yaqin golografik displey: N = {N}, λ = {lam} nm. w = {w} mm ko'z oynasi uchun maksimal ko'rish maydonini gradusda toping (Δθ ≈ Nλ/w).", "°", "N*lam*1e-6/w*180/Math.PI", {'N': ('list', [1280, 1920, 2560, 3840, 4096]), 'lam': [405, 680, 1], 'w': [2, 12, 0.5]}, 0.02, False),
 ("Golografik to'lqin o'tkazgich shishasining sindirish ko'rsatkichi n = {n}. To'liq ichki qaytish uchun ichki tarqalish burchagi (normalga nisbatan) qanday qiymatdan katta bo'lishi kerak? Javob gradusda.", "°", "Math.asin(1/n)*180/Math.PI", {'n': [1.4, 2, 0.01]}, 0.01, False),
])
