# KnowHisWords backend

Django REST Framework API for KnowHisWords. **This folder is structure only.** Every Python file is an empty placeholder with a one-line note saying what it will hold. Nothing runs yet.

## Layout

```
manage.py
config/                  Project package
  settings/
    base.py              Shared settings
    local.py             Local development
    production.py        Production
  urls.py                Mounts each app under /api/v1/
  wsgi.py  asgi.py
apps/
  core/                  Shared base models, permissions, pagination, error handling
  accounts/              Register, sign in, email verification, password reset, roles (free, premium, admin)
  bible/                 66 books, chapters and verses of the WEB, reference validation
    management/commands/import_scripture.py
  content/               Explanation layers per verse and who may read each
    selectors.py         Returns only the layers the reader is entitled to
  billing/               Plans, hosted checkout, subscriptions
    webhooks.py          The only place premium access is granted
  imports/               Admin workbook import: upload, column mapping, validation report, publish
    parsers.py
  contact/               Contact page messages
requirements/
  base.txt  local.txt  production.txt
static/  templates/
.env.example
```

Each app has the usual `apps.py`, `models.py`, `serializers.py`, `views.py`, `urls.py`, `admin.py`, `permissions.py`, `services.py`, `migrations/` and `tests/`.

## What the website expects from the API

The frontend in `../frontend` already shows the shape of every call. Its simulated versions live in `frontend/src/lib`:

| Frontend file (simulated)                               | Backend app |
| ------------------------------------------------------- | ----------- |
| `lib/auth/session.ts`, `lib/auth/actions.ts`            | `accounts`  |
| `lib/bible/books.ts`, `lib/bible/scripture.ts`          | `bible`     |
| `lib/content/layers.ts`, `lib/content/verse-content.ts` | `content`   |
| `lib/billing/plans.ts`, `lib/billing/actions.ts`        | `billing`   |
| `lib/admin/mock-data.ts`                                | `imports`   |
| `lib/contact/actions.ts`                                | `contact`   |

Two rules from the brief must hold in the API: premium layer text is never returned to a reader who isn't entitled to it, and premium access is granted only from verified payment webhooks.
