# Personal area

The private `/f/` route has its own design and stays out of the public sitemap. Keep its robots directive in [layout.tsx](layout.tsx). Use synthetic data for screenshots and interaction tests.

## Screen map

| Screen | Files and behavior |
| --- | --- |
| Sign-in and navigation | [page.tsx](page.tsx) owns session state, browser history and the Finance tab. [PasswordScreen](components/PasswordScreen.tsx) shows an email field only when a login email is not configured. |
| Home | [PersonalAreaHome](components/PersonalAreaHome.tsx) offers two destinations. [Orbit](components/Orbit.tsx) contains the vector planet, coins and checklist. Home shows no records and performs no task or transaction query. |
| To-do | [TodoView](components/TodoView.tsx) loads the task list. Preserve inline editing, completion order, drag handles, arrow-key reordering, rollback and 15-item pages. The progress ring uses the whole list. |
| Finance dashboard | [DashboardView](components/DashboardView.tsx) uses the all-time available balance and six monthly closes. Selecting a point shows that month's closing balance. The ring compares current-month income and spending. Search and type filters affect the ledger only. |
| Finance summary | [SummaryView](components/SummaryView.tsx) displays monthly candles, earnings and six-month pages of monthly totals. Each candle is a button. Only the plot scrolls horizontally. Earnings by age depend on the date of birth. Preserve the calculations in [financeUtils](../../lib/financeUtils.ts). |
| Finance dialogs | [Sheet](components/Sheet.tsx) manages modal focus and dismissal. [TransactionModal](components/TransactionModal.tsx) handles both adding and editing with the same [AmountInput](components/AmountInput.tsx). [DeleteConfirmModal](components/DeleteConfirmModal.tsx) asks for confirmation before deletion. |

## Theme

The sign-in form and account controls use the shared [theme switch](../components/common/ThemeToggle.tsx). [light.css](light.css) follows both private stylesheets. Keep light colors under the themed `.personal` selector and retain the gold balance chart. Verify the switch on the narrow header as well as the desktop sidebar. Test with synthetic records.

## Layout and motion

Keep rules under `.personal`. [personal.css](personal.css) owns the shared dark surfaces, navigation, lock screen, home and tasks. [finance.css](finance.css) owns charts, transactions, dialogs and reduced motion. Gold highlights balances and primary actions, mint indicates incoming money or completion, and coral marks outgoing money or deletion. Amounts use Indian rupee formatting.

Above 900px the navigation sits on the left. Up to 900px, account actions move to the header and the three destinations sit in a fixed bottom bar. Up to 750px finance panels stack and forms open from below. Check safe-area clearance, short landscape forms and 320px layouts with long amounts.

Animations draw charts, fill rings and move completed tasks. Keep numeric values accurate throughout transitions. With reduced motion, CSS displays the final states and the task list skips layout animation.

## Checks

Run `npm run lint`, `npm run build` and `git diff --check`. Check signed-out and authenticated views, direct links with `?section=todo` and `?section=finance`, browser history and logout. Test empty and populated states, keyboard and touch controls, both pagination sizes, transaction validation and cancelled deletion. Exercise task editing, dragging and arrow-key reordering. Check the 6M, 1Y and All chart ranges with positive, negative and unchanged months.
