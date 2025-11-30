
// processing countries file class
export class Data {
    // get data from json file
    static async getCountries() {
        const response = await fetch("data.json");
        if (!response.ok) {
            throw new Error(`HTTP Error! Status: ${response.status}`);
        }
        const countries = await response.json();
        return countries;
    }
}


// async function main() {
//     try{
//         const countries = await Data.getCountries();
//         Object.keys(countries).forEach(countryKey => {
//         console.log(countryKey);              // Yemen
//         console.log(countries[countryKey]);   // بيانات اليمن
//         console.log(countries[countryKey].name); // الاسم بالعربي
//     });
//     }
//     catch(e){
//         console.log("Error: " + e);
//     }
// }

// main();

