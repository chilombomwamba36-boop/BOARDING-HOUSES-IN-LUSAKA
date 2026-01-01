import { StatusBar, Style } from '@capacitor/status-bar';
import { SplashScreen } from '@capacitor/splash-screen';

export const initCapacitor = async () => {
    try {
        // Style the status bar
        await StatusBar.setStyle({ style: Style.Dark });
        await StatusBar.setBackgroundColor({ color: '#1E3A8A' });

        // Hide splash screen after a delay
        setTimeout(async () => {
            await SplashScreen.hide();
        }, 2000);
    } catch (e) {
        console.warn('Capacitor not detected:', e);
    }
};
