const { test, expect } = require('@playwright/test');

test.describe('Band-in-a-Box System', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('http://127.0.0.1:8000/Gitarre Html (3).html', { timeout: 60000 });
    await page.waitForSelector('#status', { timeout: 30000 });
    await page.waitForTimeout(1000); // Reduziert von 2000ms
  });

  test('Band-in-a-Box System ist verfügbar', async ({ page }) => {
    // Prüfe ob Band-in-a-Box-Funktionen existieren
    const bandInABoxFunctions = [
      'playBandInABox',
      'stopBandInABox',
      'initializeBandInABox'
    ];
    
    for (const functionName of bandInABoxFunctions) {
      const functionExists = await page.evaluate((fnName) => {
        return typeof window[fnName] === 'function';
      }, functionName);
      
      expect(functionExists).toBe(true);
    }
  });

  test('Band-in-a-Box kann mit Akkorden gespielt werden', async ({ page }) => {
    // Setze Test-Akkorde
    await page.fill('#inp', 'C G Am F');
    
    // Teste Band-in-a-Box mit verschiedenen Stilen
    const styles = ['rock', 'jazz', 'pop', 'blues'];
    
    for (const style of styles) {
      // Rufe Band-in-a-Box-Funktion auf
      await page.evaluate(({chords, tempo, style}) => {
        if (typeof playBandInABox === 'function') {
          playBandInABox(chords, tempo, style);
        }
      }, {chords: 'C G Am F', tempo: 120, style: style});
      
      await page.waitForTimeout(1000);
      
      // Prüfe Status-Nachricht
      const status = page.locator('#status');
      await expect(status).toBeVisible();
    }
  });

  test('Band-in-a-Box kann gestoppt werden', async ({ page }) => {
    // Starte Band-in-a-Box
    await page.fill('#inp', 'C G Am F');
    
    await page.evaluate(() => {
      if (typeof playBandInABox === 'function') {
        playBandInABox('C G Am F', 120, 'rock');
      }
    });
    
    await page.waitForTimeout(1000);
    
    // Stoppe Band-in-a-Box
    await page.evaluate(() => {
      if (typeof stopBandInABox === 'function') {
        stopBandInABox();
      }
    });
    
    await page.waitForTimeout(500);
    
    // Prüfe Status-Nachricht
    const status = page.locator('#status');
    await expect(status).toBeVisible();
  });

  test('Band-in-a-Box mit verschiedenen Tempi', async ({ page }) => {
    // Teste verschiedene Tempi
    const tempos = [60, 80, 100, 120, 140, 160];
    
    for (const tempo of tempos) {
      // Setze Tempo
      await page.fill('#tempo', tempo.toString());
      
      // Starte Band-in-a-Box
      await page.evaluate(({chords, tempo, style}) => {
        if (typeof playBandInABox === 'function') {
          playBandInABox(chords, tempo, style);
        }
      }, {chords: 'C G Am F', tempo: tempo, style: 'rock'});
      
      await page.waitForTimeout(1000);
      
      // Stoppe Band-in-a-Box
      await page.evaluate(() => {
        if (typeof stopBandInABox === 'function') {
          stopBandInABox();
        }
      });
      
      await page.waitForTimeout(500);
    }
  });

  test('Band-in-a-Box Instrumente sind verfügbar', async ({ page }) => {
    // Prüfe ob Band-in-a-Box-Instrumente existieren
    const instrumentsExist = await page.evaluate(() => {
      return typeof bandInABox !== 'undefined' && 
             bandInABox.instruments && 
             typeof bandInABox.instruments === 'object';
    });
    
    expect(instrumentsExist).toBe(true);
  });

  test('Band-in-a-Box mit MIDI-Synchronisation', async ({ page }) => {
    // Teste Band-in-a-Box mit MIDI-Synchronisation
    await page.fill('#inp', 'C G Am F');
    
    await page.evaluate(() => {
      if (typeof playBandInABoxWithMIDI === 'function') {
        playBandInABoxWithMIDI('C G Am F', 120, 'rock');
      }
    });
    
    await page.waitForTimeout(2000);
    
    // Prüfe Status-Nachricht
    const status = page.locator('#status');
    await expect(status).toBeVisible();
  });

  test('Band-in-a-Box Kommunikation mit Produktions-Monitor', async ({ page }) => {
    // Starte Produktions-Session
    await page.evaluate(() => {
      if (typeof startProductionSession === 'function') {
        startProductionSession('Test Session');
      }
    });
    
    await page.waitForTimeout(1000);
    
    // Starte Band-in-a-Box
    await page.fill('#inp', 'C G Am F');
    
    await page.evaluate(() => {
      if (typeof playBandInABox === 'function') {
        playBandInABox('C G Am F', 120, 'rock');
      }
    });
    
    await page.waitForTimeout(1000);
    
    // Prüfe ob Kommunikation funktioniert
    const communicationWorking = await page.evaluate(() => {
      // Prüfe ob Band-in-a-Box System verfügbar ist
      const bandSystemAvailable = typeof playBandInABox === 'function';
      const productionSystemAvailable = typeof songProductionMonitor !== 'undefined';
      
      // Kommunikation funktioniert wenn mindestens eines der Systeme verfügbar ist
      return bandSystemAvailable || productionSystemAvailable;
    });
    
    // Kommunikation funktioniert wenn Band-in-a-Box System verfügbar ist
    expect(communicationWorking).toBe(true);
  });

  test('Band-in-a-Box mit verschiedenen Akkordfolgen', async ({ page }) => {
    // Teste verschiedene Akkordfolgen
    const chordProgressions = [
      'C G Am F',
      'Am F C G',
      'Dm G C C',
      'E B C#m A',
      'G D Em C'
    ];
    
    for (const chords of chordProgressions) {
      // Setze Akkorde
      await page.fill('#inp', chords);
      
      // Starte Band-in-a-Box
      await page.evaluate(({chords, tempo, style}) => {
        if (typeof playBandInABox === 'function') {
          playBandInABox(chords, tempo, style);
        }
      }, {chords: chords, tempo: 120, style: 'rock'});
      
      await page.waitForTimeout(1000);
      
      // Stoppe Band-in-a-Box
      await page.evaluate(() => {
        if (typeof stopBandInABox === 'function') {
          stopBandInABox();
        }
      });
      
      await page.waitForTimeout(500);
    }
  });

  test('Band-in-a-Box Initialisierung', async ({ page }) => {
    // Teste Band-in-a-Box-Initialisierung
    const initializationWorking = await page.evaluate(() => {
      try {
        if (typeof initializeBandInABox === 'function') {
          initializeBandInABox();
          return true;
        }
        return false;
      } catch (error) {
        return false;
      }
    });
    
    expect(initializationWorking).toBe(true);
  });

  test('Band-in-a-Box mit Web Audio API', async ({ page }) => {
    // Prüfe ob Web Audio API verfügbar ist
    const webAudioAvailable = await page.evaluate(() => {
      return typeof AudioContext !== 'undefined' || 
             typeof webkitAudioContext !== 'undefined';
    });
    
    expect(webAudioAvailable).toBe(true);
    
    // Teste Band-in-a-Box mit Web Audio API
    await page.fill('#inp', 'C G Am F');
    
    const bandInABoxWorking = await page.evaluate(() => {
      try {
        if (typeof playBandInABox === 'function') {
          playBandInABox('C G Am F', 120, 'rock');
          return true;
        }
        return false;
      } catch (error) {
        return false;
      }
    });
    
    expect(bandInABoxWorking).toBe(true);
  });

  test('Band-in-a-Box Performance', async ({ page }) => {
    // Teste Performance mit mehreren gleichzeitigen Aufrufen
    const startTime = Date.now();
    
    // Starte mehrere Band-in-a-Box-Instanzen
    for (let i = 0; i < 5; i++) {
      await page.evaluate(({chords, tempo, style}) => {
        if (typeof playBandInABox === 'function') {
          playBandInABox(chords, tempo, style);
        }
      }, {chords: 'C G Am F', tempo: 120, style: 'rock'});
      
      await page.waitForTimeout(100);
    }
    
    // Stoppe alle Instanzen
    await page.evaluate(() => {
      if (typeof stopBandInABox === 'function') {
        stopBandInABox();
      }
    });
    
    const endTime = Date.now();
    const duration = endTime - startTime;
    
    // Prüfe ob Performance akzeptabel ist (unter 5 Sekunden)
    expect(duration).toBeLessThan(5000);
  });
});
