const {test,expect} = require('@playwright/test')
const ExcelJs = require('exceljs');

async function writeExcel(searchText,replacedText,change,filePath)
{
  
const workbook = new ExcelJs.Workbook();
await workbook.xlsx.readFile(filePath)
 const worksheet = workbook.getWorksheet('Sheet1');

 const output = readExcel(worksheet,searchText);
    const cell = worksheet.getCell(output.row, output.column + change.colChange);
    cell.value = replacedText;
    await workbook.xlsx.writeFile(filePath)
}

function readExcel(worksheet,searchText)
{
      let output = {row:-1, column:-1};
  worksheet.eachRow((row, rowNumber) =>
    {
        row.eachCell((cell, colNumber) =>
        {
            if(cell.value === searchText)
            {
            console.log(rowNumber);
            output.row = rowNumber;
            console.log(colNumber);
            output = {row: output.row, column: colNumber};
            }
        });
    });
    return output;
}

//writeExcel("Mango",350,{rowChange:0,colChange:0},"H:/Udaya/exceldownload.xlsx");

test('Excel Read/Write Test', async ({page}) =>
{
    const textSearch = 'Mango';
    const updateValue = '350';
    
    await page.goto("https://rahulshettyacademy.com/upload-download-test/index.html");
    const downloadPromise = page.waitForEvent('download');
    await page.getByRole('button', {name:'Download'}).click();
    const d1 = await downloadPromise;

    const filePath = 'C:/Users/dell/Downloads/download.xlsx';
    await d1.saveAs(filePath);
    console.log("File Downloaded Successfully");
    await writeExcel("Mango",350,{rowChange:0,colChange:2},filePath);
    await page.locator("#fileinput").setInputFiles(filePath);
    const desiredRow = await page.getByRole('row').filter({has : page.getByText(textSearch)});
    await expect(desiredRow.locator("#cell-4-undefined")).toContainText(updateValue);
    console.log("File Uploaded Successfully");
});
