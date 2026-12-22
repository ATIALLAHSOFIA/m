# V6: photographic welcome and settings repair

The custom workspace photograph is stored at frontend/public/moneta-workspace.webp (640 × 360 optimized WebP). Its Git blob SHA is f3554db415adf479960b7199d790a860d0177cbf. The welcome page displays the image with a dark left-side contrast gradient and bottom fade; other public pages reuse it with a pale overlay.

Settings now has profile editing, explicit save and cancel states, account-type display, persistent device preferences, password confirmation, visibility controls and inline validation. Profile updates persist via the authenticated API and are audited. Session handling rejects stale responses and signs out expired sessions without wiping a newer login. Five frontend session tests and additional backend profile/password assertions are required during the Docker build. No real user accounts or credentials are used in tests.
