## How do Pick and Omit utility types prevent code duplication while creating specialized "slices" of a master interface? Discuss how this keeps your code DRY (Don't Repeat Yourself).

## ANS ==>
Pick হলো এমন একটি utility type যা কোনো type বা interface থেকে নির্দিষ্ট কিছু property নিয়ে নতুন type তৈরি করে।

Omit হলো এমন একটি utility type যা কোনো type বা  interface থেকে নির্দিষ্ট কিছু property বাদ দিয়ে নতুন type তৈরি করে।

Pick এবং Omit যেকোনো  type বা interface থেকে প্রয়োজন অনুযায়ী property নিয়ে নতুন type তৈরি করতে পারে বলে একই structure বারবার লিখতে হয় না। এভাবে existing type reuse করা যায় code duplication কমে এবং এক জায়গায় change করলে সব জায়গায় update হয়ে যায়। এবং DRY Don’t Repeat Yourself থাকে।