/* Picture walks for Grade 3 Mathematics. How the lines work: walk.js */
G1.walks(String.raw`
# b1
@ pic blocks:9
Imagine you are counting small blocks. One, two, three, and so on, up to nine.
Each small block is **one**. We call these the **ones**.

@ plain; ones10 170,165 200 = ten ones; > 285,165 370,165; stick 470,165 230 = one ten
Now add one more. You have ten! Ten loose blocks are hard to count, so we snap them together into one long stick.
The stick is worth **ten**. It is still ten ones, just joined together.
? How many ones are in one stick? | 10 | 1 | 100

@ plain; sticks10 160,165 210 = ten tens; > 300,165 370,165; square 490,165 210 = one hundred
Keep going until you have ten sticks. Push them together, and they make one big square.
Ten tens make **one hundred**. So the big square is worth 100.
? How many sticks make the big square? | 10 | 100 | 3

@ pic blocks:347
Now look at this pile. Count the big squares first: 100, 200, 300. Next, count the sticks: 10, 20, 30, 40. Last, count the small blocks: 7.
Put them together: 300 and 40 and 7. That is three hundred forty-seven!

@ pic table:Hundreds,Tens,Ones;3,4,7 + blocks:347
We write it as 347. The 3, the 4 and the 7 are called **digits**. Each digit has its own **place**, like a seat with a name on it.
The 3 sits in the hundreds place, so it means 3 hundreds, or 300. The 4 sits in the tens place, so it means 40. The 7 sits in the ones place, so it means just 7.
? What is the 4 worth in 347? | 40 | 4 | 400

@ pic table:Hundreds,Tens,Ones;7,4,3 + blocks:743
Let's swap two of the digits. Now the 7 sits in the hundreds place, and the 3 sits in the ones place.
Look how big the pile is now! We used the same three digits, but the 3 and the 7 changed seats, so now they are worth something different.
? Which number is bigger? | 743 | 347

@ pic table:Hundreds,Tens,Ones;5,0,7 + blocks:507
What if there are no sticks at all? Look: 5 big squares, no sticks, and 7 small blocks.
We write a 0 in the tens place to keep the seat. If we forgot the zero, we would write 57, and that is much smaller than 507!
? What does the 0 in 507 tell us? | There are no tens | There are no hundreds | There are no ones
`);
