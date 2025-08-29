const express = require('express');
const app = express();

app.use(express.json());

app.post('/bfhl', (req, res) => {

  try {
    const input = req.body.data;
    const user_id = "john_doe_17091999"; 
    const email = "john@xyz.com";
    const roll_number = "ABCD123";

    let even_numbers = [];
    let odd_numbers = [];
    let alphabets = [];
    let special_characters = [];
    let sum = 0;
    let chars = [];

    input.forEach(item => {
      if (/^\d+$/.test(item)) {
        if (parseInt(item) % 2 === 0) even_numbers.push(item);
        else odd_numbers.push(item);
        sum += parseInt(item);
      } else if (/^[a-zA-Z]+$/.test(item)) {
        alphabets.push(item.toUpperCase());
        chars.push(item);
      } else {
        special_characters.push(item);
      }
    });

   
    let concat_string = chars.reverse().map((c, i) =>
      i % 2 === 0 ? c.toUpperCase() : c.toLowerCase()
    ).join('');

    res.status(200).json({
      is_success: true,
      user_id,
      email,
      roll_number,
      odd_numbers,
      even_numbers,
      alphabets,
      special_characters,
      sum: sum.toString(),
      concat_string
    });
  } catch (error) {
    res.status(400).json({ is_success: false, error: error.message });
  }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

