import { Api } from './Api.js';
import { Data } from './Data.js';

class UI {
    constructor() {
        this.data = null;
        this.timesCache = {}; // لتخزين أوقات الصلاة لكل مدينة

        // DOM variables
        this.selectCountry = document.getElementById("selectCountry");
        this.selectCity = document.getElementById("selectCity");
        this.btnShowTimes = document.getElementById("btnShow");

        // times
        this.fajerTime = document.getElementById("fajerTime");
        this.dhuhrTime = document.getElementById("dhuhrTime");
        this.asrTime = document.getElementById("asrTime");
        this.maghribTime = document.getElementById("maghribTime");
        this.ishaTime = document.getElementById("ishaTime");
        this.sunriseTime = document.getElementById("sunriseTime");

        // التاريخ والمدينة المختارة
        this.currentDate = document.getElementById("currentDate");
        this.selectedCityText = document.getElementById("selectedCity");
    }

    async init() {
        // جلب الدول والمدن مرة واحدة
        this.data = await Data.getCountries();
        this.setCountries();
        const firstCountryKey = this.selectCountry.value;
        this.setCities(firstCountryKey);

        // listeners
        this.selectCountry.addEventListener('change', async () => {
            this.setCities(this.selectCountry.value);
            await this.setTimes(); // تحديث الأوقات عند تغيير الدولة
        });

        this.selectCity.addEventListener('change', async () => {
            await this.setTimes(); // تحديث الأوقات عند تغيير المدينة
        });

        this.btnShowTimes.addEventListener("click", async () => {
            await this.setTimes(); // تحديث الأوقات عند الضغط على الزر
        });

        // عرض الأوقات لأول دولة/مدينة عند التحميل
        await this.setTimes();
    }

    setCountries() {
        const fragment = document.createDocumentFragment();
        Object.keys(this.data).forEach((countryKey, index) => {
            const option = document.createElement("option");
            option.value = countryKey;
            option.textContent = this.data[countryKey].name;
            fragment.appendChild(option);

            if (index === 0) this.selectCountry.value = countryKey; // أول دولة افتراضية
        });
        this.selectCountry.appendChild(fragment);
    }

    setCities(countryKey) {
        this.selectCity.innerHTML = "";
        const cities = this.data[countryKey].cities;
        const fragment = document.createDocumentFragment();

        cities.forEach((city, index) => {
            const option = document.createElement("option");
            option.value = city.value;
            option.textContent = city.name;
            fragment.appendChild(option);

            if (index === 0) this.selectCity.value = city.value; // أول مدينة افتراضية
        });

        this.selectCity.appendChild(fragment);
    }

    convertTo12Hour(timeStr) {
        if (!timeStr || timeStr === "--:--") return "--:--";
        const [hoursStr, minutes] = timeStr.split(':');
        let hours = parseInt(hoursStr);
        const ampm = hours >= 12 ? 'PM' : 'AM';
        hours = hours % 12;
        if (hours === 0) hours = 12;
        return `${hours}:${minutes} ${ampm}`;
    }

    updateDate() {
        const now = new Date();
        const options = { day: '2-digit', month: 'short', year: 'numeric' };
        const formatted = now.toLocaleDateString('ar-EG', options); // صيغة عربية
        this.currentDate.textContent = `التاريخ: ${formatted}`;
    }

    async setTimes() {
        const country = this.selectCountry.value;
        const city = this.selectCity.value;
        const cacheKey = `${country}_${city}`;

        let timings;

        if (this.timesCache[cacheKey]) {
            timings = this.timesCache[cacheKey];
        } else {
            try {
                const response = await Api.getTimesByCity(country, city);
                timings = response.data.timings;
                this.timesCache[cacheKey] = timings; // تخزين النتيجة
            } catch (err) {
                console.error("حدث خطأ في جلب أوقات الصلاة:", err);
                timings = {
                    Fajr: "--:--",
                    Sunrise: "--:--",
                    Dhuhr: "--:--",
                    Asr: "--:--",
                    Maghrib: "--:--",
                    Isha: "--:--"
                };
            }
        }

        // تحديث الجدول بصيغة 12 ساعة
        this.fajerTime.textContent = this.convertTo12Hour(timings.Fajr);
        this.sunriseTime.textContent = this.convertTo12Hour(timings.Sunrise);
        this.dhuhrTime.textContent = this.convertTo12Hour(timings.Dhuhr);
        this.asrTime.textContent = this.convertTo12Hour(timings.Asr);
        this.maghribTime.textContent = this.convertTo12Hour(timings.Maghrib);
        this.ishaTime.textContent = this.convertTo12Hour(timings.Isha);

        // تحديث المدينة المختارة
        this.selectedCityText.textContent = this.selectCity.options[this.selectCity.selectedIndex].text;

        // تحديث التاريخ
        this.updateDate();
    }
}

// بدء التطبيق
async function main() {
    const ui = new UI();
    await ui.init();
}

main();
