#!/usr/bin/env python3
import os
import sys
import wave

def check_wav(path):
    try:
        with wave.open(path, 'rb') as w:
            rate = w.getframerate()
            frames = w.getnframes()
            duration = frames / float(rate)
            channels = w.getnchannels()
            return rate, duration, channels
    except Exception as e:
        return None

def main(dirpath='dataset/processed'):
    issues = []
    for fn in os.listdir(dirpath):
        if not fn.lower().endswith('.wav'):
            continue
        p = os.path.join(dirpath, fn)
        info = check_wav(p)
        if not info:
            issues.append((fn, 'invalid'))
            continue
        rate, duration, channels = info
        if rate != 22050:
            issues.append((fn, f'rate {rate}'))
        if duration < 0.5 or duration > 20:
            issues.append((fn, f'duration {duration:.2f}s'))
    if issues:
        print('Found issues:')
        for i in issues:
            print(i[0], i[1])
        sys.exit(2)
    print('All files OK')

if __name__ == '__main__':
    main(sys.argv[1] if len(sys.argv) > 1 else 'dataset/processed')
