const { app, BrowserWindow, dialog } = require('electron');
const { spawn } = require('child_process');
const path = require('path');
const http = require('http');
const fs = require('fs');

let mainWindow;
let javaProcess;

function getJarPath() {
  const localJar = path.join(__dirname, 'ResumeBuilder.jar');
  const parentJar = path.join(__dirname, '..', 'ResumeBuilder.jar');
  
  if (fs.existsSync(localJar)) {
    return localJar;
  } else if (fs.existsSync(parentJar)) {
    return parentJar;
  }
  return null;
}

function startJavaBackend() {
  const jarPath = getJarPath();
  
  if (!jarPath) {
    dialog.showErrorBox(
      'Erro de Inicialização',
      'O arquivo ResumeBuilder.jar não foi encontrado. Por favor, compile o projeto primeiro.'
    );
    app.quit();
    return;
  }

  // Spawns 'java -jar ResumeBuilder.jar' silently in the background
  javaProcess = spawn('java', ['-jar', jarPath], {
    stdio: 'ignore',
    windowsHide: true // Hides the cmd black window on Windows
  });

  javaProcess.on('error', (err) => {
    dialog.showErrorBox(
      'Erro ao iniciar servidor',
      `Não foi possível iniciar o servidor Java. Certifique-se de que o Java 17+ está instalado e configurado no PATH.\nErro: ${err.message}`
    );
    app.quit();
  });
}

function createWindow() {
  mainWindow = new BrowserWindow({
    width: 1280,
    height: 800,
    minWidth: 1024,
    minHeight: 768,
    title: "Resume Builder Desktop",
    webPreferences: {
      nodeIntegration: false,
      contextIsolation: true
    }
  });

  // Hides the standard top menu bar for a cleaner premium look
  mainWindow.setMenuBarVisibility(false);

  // Poll port 8085 until the Spring Boot server responds, then load page
  const checkServer = () => {
    http.get('http://localhost:8085', (res) => {
      mainWindow.loadURL('http://localhost:8085');
    }).on('error', () => {
      // Server not ready yet, retry in 200ms
      setTimeout(checkServer, 200);
    });
  };

  checkServer();

  mainWindow.on('closed', () => {
    mainWindow = null;
  });
}

app.on('ready', () => {
  startJavaBackend();
  createWindow();
});

app.on('window-all-closed', () => {
  cleanupAndQuit();
});

function cleanupAndQuit() {
  if (javaProcess) {
    try {
      // Kills the backend Java subprocess
      javaProcess.kill();
    } catch (e) {
      console.error('Failed to kill Java process:', e);
    }
  }
  if (process.platform !== 'darwin') {
    app.quit();
  }
}
