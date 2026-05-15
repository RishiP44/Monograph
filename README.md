# 📄 Monograph HTML Formatter - User Guide

Welcome! This tool is designed to help you quickly format program text for the college website. You don't need to know any coding to use it. Just follow these simple steps to get started.

---

## 1. Initial Setup (One-time only)

To run this program, your computer needs a small helper called **Node.js**.

1.  **Download Node.js**: Go to [nodejs.org](https://nodejs.org/) and click the button that says **"LTS"** (it stands for Long Term Support).
2.  **Install it**: Run the file you just downloaded and click "Next" through the installer. You don't need to change any settings.
3.  **Restart your computer**: This ensures your computer recognizes the new tool.

---

## 2. How to Run the Program

Whenever you want to use the formatter, follow these steps:

1.  **Open the Folder**: Open the folder where this program is saved (`Monograph`).
2.  **Open the Terminal**:
    - **Windows**: Click in the "Address Bar" at the top of the folder window, type **`cmd`**, and press **Enter**.
    - **Mac**: Right-click the folder and select **"New Terminal at Folder"**.
3.  **Start the Tool**: Type the following command and press **Enter**:
    ```bash
    npm start
    ```

---

## 3. How to Use the Formatter

Once the program is running:

1.  **Select a Section**: Type the **number** of the section you are working on (e.g., `1` for Description) and press **Enter**.
2.  **Paste your Text**: Copy your raw text from Genesis/Wingraph and paste it into the window.
    - *Tip: In most terminals, you can just right-click to paste.*
3.  **Finish your Paste**: After pasting, press **Enter** to go to a new line, type the word **`END`**, and press **Enter** again.
4.  **Copy the Result**: Highlight the formatted HTML that appears, right-click to copy it, and paste it into your website editor.
5.  **Continue or Exit**: Type **`y`** to do another section, or **`n`** to close the program.

---

## 💡 Pro Tips
- **Application Info**: For the application section, make sure the Program Title is on the first line and the Program Code is on the second line (or same line). The tool will handle the rest!
- **Links**: Don't worry about web addresses (URLs). The tool will automatically turn them into clickable links for you.
- **Accidental Closure**: If the window closes, just repeat the steps in "How to Run the Program" to open it again.
