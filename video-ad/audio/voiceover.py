"""
الفويس أوفر (سعودي، صوت رجالي: ar-SA-HamedNeural من Microsoft عن طريق edge-tts).
كل سطر: (المعرّف, الثانية اللي يبدأ فيها في الفيديو, النص).
- التوقيت هنا هو توقيت الفيديو النهائي.
- لو عدّلت نص، امسح ملفه من audio/vo/ وشغّل السكريبت تاني (محتاج إنترنت).

تشغيل:  python3 audio/voiceover.py        → يولّد audio/vo/*.mp3 ويطبع المدد
"""
import json
import os
import subprocess
import sys

VOICE = 'ar-SA-HamedNeural'
RATE = '+10%'
PITCH = '-2Hz'

HERE = os.path.dirname(os.path.abspath(__file__))
VO_DIR = os.path.join(HERE, 'vo')

LINES = [
    # التوقيت = بداية الملف؛ الكلام نفسه بيبدأ بعده بحوالي 0.2 ثانية
    # المشهد 1 — الهوك
    ('v01', 0.2, 'فيه أشياء تولّع... وأنت ما تدري!'),
    # المشهد 2 — الشمس
    ('v02', 5.3, 'الشمس... كرة نار ضخمة.'),
    ('v03', 8.0, 'سطحها حوالي خمسة آلاف وخمسمية درجة.'),
    ('v04', 11.3, 'وطاقتها أصل معظم الطاقة على الأرض.'),
    # المشهد 3 — النار
    ('v05', 13.85, 'النار تحتاج ثلاث أشياء:'),
    ('v06', 15.65, 'حرارة،'),
    ('v07', 16.25, 'وقود،'),
    ('v08', 16.85, 'وأكسجين.'),
    ('v09', 18.6, 'ولو نقص واحد منها ما تشتعل.'),
    ('v10', 20.95, 'الدخان يقتل أكثر من اللهب.'),
    ('v11', 23.5, 'والثواني الأولى هي اللي تفرق.'),
    # المشهد 4 — من شرارة لحريق
    ('v12', 26.2, 'من شرارة... لحريق في دقايق.'),
    ('v13', 29.45, 'الفرق بين شرارة وكارثة... دقايق.'),
    # المشهد 5 — البراند (نسخة مختصرة، والتفاصيل كاملة مكتوبة على الشاشة)
    ('v14', 33.15, 'برج الأعالي للأمن والسلامة.'),
    ('v15', 35.6, 'تصميم وتوريد وتركيب وصيانة.'),
    ('v16', 38.3, 'وفق الكود السعودي، وفي كل المملكة.'),
    ('v17', 41.05, 'اطلب عرض سعرك أو كلمنا واتساب.'),
    ('v18', 43.4, 'برج الأعالي دوت كوم.'),
]


def duration(path):
    out = subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', path],
                         capture_output=True, text=True).stdout
    return float(out.strip())


def main():
    os.makedirs(VO_DIR, exist_ok=True)
    proxy = os.environ.get('HTTPS_PROXY') or os.environ.get('https_proxy')
    info = []
    for vid, t, text in LINES:
        mp3 = os.path.join(VO_DIR, f'{vid}.mp3')
        if not os.path.exists(mp3) or '--force' in sys.argv:
            cmd = ['edge-tts', '--voice', VOICE, f'--rate={RATE}', f'--pitch={PITCH}', '--text', text, '--write-media', mp3]
            if proxy:
                cmd += ['--proxy', proxy]
            subprocess.run(cmd, check=True, capture_output=True)
        d = duration(mp3)
        info.append({'id': vid, 'start': t, 'duration': round(d, 3), 'text': text})
        print(f'{vid}  {t:6.2f}s → {t + d:6.2f}s  ({d:.2f}s)  {text}')
    with open(os.path.join(VO_DIR, 'lines.json'), 'w', encoding='utf-8') as f:
        json.dump(info, f, ensure_ascii=False, indent=1)


if __name__ == '__main__':
    main()
