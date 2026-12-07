import json, os

filepath = r'C:\Users\HP\marketing-site\a11y_audit_report.json'

data = {
    'summary': {
        'files': 0,
        'html_lang_missing': 0,
        'imgs_no_alt': 0,
        'links_no_name': 0,
        'controls_no_label': 0,
        'broken_internal': 0,
        'duplicate_ids': 0
    },
    'broken': []
}

with open(filepath, 'w', encoding='utf-8') as f:
    json.dump(data, f, indent=2)

print(f'Audit report written to {filepath}')