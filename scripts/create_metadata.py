#!/usr/bin/env python3
import os
import csv

def main(src='dataset/wavs', out='dataset/metadata.csv'):
    rows = []
    for fn in sorted(os.listdir(src)):
        if not fn.lower().endswith('.wav'):
            continue
        txt = fn + '.txt'
        text = ''
        if os.path.exists(os.path.join(src, txt)):
            with open(os.path.join(src, txt), 'r', encoding='utf-8') as f:
                text = f.read().strip()
        rows.append((fn, text, 'michael'))
    with open(out, 'w', newline='', encoding='utf-8') as f:
        w = csv.writer(f, delimiter='|')
        for r in rows:
            w.writerow(r)
    print('Wrote', out)

if __name__ == '__main__':
    main()
