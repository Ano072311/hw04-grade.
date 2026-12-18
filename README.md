```text
 PS C:\Users\User\Desktop\10x-js\hw-04-grade> node grade.js
შესანიშნავი შედეგია
ქულა: 100 | შეფასება: A | სტატუსი: passed

PS C:\Users\User\Desktop\10x-js\hw-04-grade> node grade.js
საჭიროებს მეტ მომზადებას
ქულა: 0 | შეფასება: F | სტატუსი: not passed

PS C:\Users\User\Desktop\10x-js\hw-04-grade> node grade.js
საჭიროებს მეტ მომზადებას
ქულა: 50 | შეფასება: F | სტატუსი: not passed

PS C:\Users\User\Desktop\10x-js\hw-04-grade> node grade.js
დამაკმაყოფილებელი შედეგია
ქულა: 51 | შეფასება: C | სტატუსი: passed

PS C:\Users\User\Desktop\10x-js\hw-04-grade> node grade.js
შესანიშნავი შედეგია

ქულა: 91 | შეფასება: A | სტატუსი: passed
PS C:\Users\User\Desktop\10x-js\hw-04-grade>
```

## ტესტირების შედეგების ცხრილი

| ქულა (`score`) | შეფასება (`grade`) | სტატუსი (`status`) | შეტყობინება (`switch`) |
| :--- | :--- | :--- | :--- |
| `0` | `F` | `not passed` | `საჭიროებს მეტ მომზადებას` |
| `50` | `F` | `not passed` | `საჭიროებს მეტ მომზადებას` |
| `51` | `C` | `passed` | `დამაკმაყოფილებელი შედეგია` |
| `91` | `A` | `passed` | `შესანიშნავი შედეგია` |
| `100` | `A` | `passed` | `შესანიშნავი შედეგია` |


