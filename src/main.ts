import { setOptions } from '@googlemaps/js-api-loader';
// Google Maps JS API loader configuration (run once at app startup) & maps load asynchronously.
setOptions({
    key: 'AIzaSyCrH3s1TIgCRfWi8tTelsKZuF5bgKjLTr8',
    libraries: ['visualization'],
});
import { platformBrowserDynamic } from '@angular/platform-browser-dynamic';
import { enableProdMode } from '@angular/core';
import * as wijmo from '@grapecity/wijmo';
import { registerLicense as syncfusionRegisterLicense } from '@syncfusion/ej2-base';
import { environment } from './environments/environment';

import { AppModule } from './app.module';
<script src="https://googleapis.com"></script>
wijmo.setLicenseKey(
    '*.arrowstream.com,883421492477574#B0C5ikJye0ICbuFkI1pjIEJCLi4TPBl5MVd5U7gHeJlGbwU4LTdHZkZjawRlMkpXR9J7cNZzUn56azlkQ4IlQMJDcNFTQtN7anxGW9klW8pFeUNVdXdFa7NjZWpnNT3iM694LVVzYvtCVp3Sbr3WVrJ6SNhXWNhlQVV4QZtSSxVUY6YGSMJWTSdGehZlT7ZESyVURwhEOrV4UVhnNotSe6UEZ5NXOPVWNrkVNwwWTKllMYh5VQh4KlR6a8NHRw4kdHRFbMh7SEhXamN6bpBTS9V7Thl6YiZjbo36L5B7KxElVjxEWh9WQWpHaTJWMX9kUo9kbrsUNXN4M7tyQaNkesVUUaJ5KqdkYDNzd5kTc4xmdx2yRmJWa43iQBhnU9tiVEZmUMxkTnJ4VrYTUhFHeEZWb4c6RBhWTI9Wa5N6MwA7Q0pmTDBXdzZzZwhWb84WY7FUbyMHVS9EdsF6MFVUbw44ZrEFNPZzYGhmWiojITJCLigDN8EUN8EkMiojIIJCL6MDO7AzN8QTM0IicfJye&Qf35VfikEMyIlI0IyQiwiIu3Waz9WZ4hXRgACdlVGaThXZsZEIv5mapdlI0IiTisHL3JSNJ9UUiojIDJCLi86bpNnblRHeFBCIyV6dllmV4J7bwVmUg2Wbql6ViojIOJyes4nILdDOIJiOiMkIsIibvl6cuVGd8VEIgc7bSlGdsVXTg2Wbql6ViojIOJyes4nI4YkNEJiOiMkIsIibvl6cuVGd8VEIgAVQM3EIg2Wbql6ViojIOJyes4nIzMEMCJiOiMkIsISZy36Qg2Wbql6ViojIOJyes4nIVhzNBJiOiMkIsIibvl6cuVGd8VEIgQnchh6QsFWaj9WYulmRg2Wbql6ViojIOJyebpjIkJHUiwiI6IzNxgDMgAjM9AjMyAjMiojI4J7QiwiIt36Yu4WYlJHdzd7byJXYuoiI0IyctRkIsISbhVmc4N5dvJncBJiOiEmTDJCLiQzN5czN4ITO4EjM4MDO8IiOiQWSiwSfdtlOicGbmJCLiIjdyIDMyIiOiIXZ6JCLlNHbhomzi',
);

syncfusionRegisterLicense('Ngo9BigBOggjHTQxAR8/V1NMaF5cXmBCf1FpRmJGdld5fUVHYVZUTXxaS00DNHVRdkdmWX5ed3ZWRmdZUkd1WEU=');

if (environment.production) {
    enableProdMode();
}

platformBrowserDynamic().bootstrapModule(AppModule);
