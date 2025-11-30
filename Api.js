
// api processing class
export class Api {

    // get times by city and country
    static async getTimesByCity(country, city) {
        const response = await fetch(
            `https://api.aladhan.com/v1/timingsByCity?country=${encodeURIComponent(country)}&city=${encodeURIComponent(city)}`
        );

        if (!response.ok) {
            throw new Error(`HTTP Error: ${response.status}`);
        }

        const data = await response.json();
        return data;
    }

    // get times by latitude and longitude
    static async getTimesByLatitude(latitude, longitude) {
        const response = await fetch(
            `https://api.aladhan.com/v1/timings?latitude=${latitude}&longitude=${longitude}&method=3`
        );

        if (!response.ok) {
            throw new Error(`HTTP Error: ${response.status}`);
        }

        const data = await response.json();
        return data;
    }
}
