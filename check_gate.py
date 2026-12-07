import json
from pathlib import Path

HOME = Path(r'C:/Users/HP')
SITE_REPORT = HOME / 'marketing-site/a11y_audit_report.json'
BASELINE = HOME / 'AppData/Local/hermes/cache/a11y/site_baseline.json'

CHECKS = ['html_lang_missing', 'imgs_no_alt', 'links_no_name', 'controls_no_label', 'broken_internal', 'duplicate_ids']

def current():
    s = json.loads(SITE_REPORT.read_text(encoding='utf-8')).get('summary', {})
    return {k: s.get(k, 0) for k in CHECKS}

cur = current()
cur['total_debt'] = sum(cur[k] for k in CHECKS)

print('Current:', cur)
print('Current total_debt:', cur['total_debt'])

if BASELINE.exists():
    base = json.loads(BASELINE.read_text(encoding='utf-8'))
    print('Baseline:', base)
    print('Baseline total_debt:', base.get('total_debt', 0))
    
    if cur['total_debt'] > base.get('total_debt', 0):
        print('REGRESSION: current > baseline')
    else:
        print('NO REGRESSION: current <= baseline')
else:
    print('Baseline does not exist')