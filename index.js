import inquirer from 'inquirer';
import qr from 'qr-image';
import fs from 'node:fs';

inquirer
  .prompt([
    {
        message : 'Type your URL: ',
        name : 'URL'
    }
  ])
  .then((answers) => {
    const url = answers.URL;
    var qr_png = qr.image(url);
    qr_png.pipe(fs.createWriteStream('qr-image.png'));

    fs.writeFile('URLs.txt', url, (err) => {
    if(err) throw err;
    console.log("URL saved to the file!");
})
  })
  .catch((error) => {
    if (error.isTtyError) {
      // Prompt couldn't be rendered in the current environment
    } else {
      // Something else went wrong
    }
  });