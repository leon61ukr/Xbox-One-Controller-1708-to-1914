# Convert an Xbox One Controller 1708 to a 1914

🇬🇧 English | [🇺🇦 Українська](README_UA.md)


## Downloads & Links

- [zadig-2.9.exe](files/zadig-2.9.exe) — [official Zadig website](https://zadig.akeo.ie/)
- [xbox-accessories_2411-2411.14001.0.appxbundle](files/xbox-accessories_2411-2411.14001.0.appxbundle)
- [DriftGuard](https://driftguard.app/)

## 1. Revert the firmware

- Connect the controller to your PC via USB.
- Paste the following command into the Windows File Explorer address bar and press Enter. Alternatively, press `Win + R`, paste the command, and press Enter.

```text
xboxaccessories://firmwareupdate?legacyDowngrade=true
```

- The Xbox Accessories app will open. Click **Revert firmware**.

![Revert firmware](screenshots/1.jpg)

- Click **Yes, revert firmware**.

![Yes, revert firmware](screenshots/1%2B.jpg)

- Wait for the process to complete.

![Firmware rollback completed](screenshots/1%2B%2B.jpg)

- [ ] Step completed

## 2. Install the WinUSB driver

- Download and run `zadig-2.9.exe`.
- Select **Options → List All Devices**.

![List All Devices](screenshots/2-.jpg)

- With the controller connected via USB, select **Controller** from the list.
- To the right of the arrow, select **WinUSB (v6.1.7600.16385)** and click **Replace Driver**.

![Replace Driver](screenshots/2.jpg)

- Wait for the process to complete. If Windows asks you to restart, postpone the restart.
- Physically unplug the controller's USB cable and reconnect it to your PC to activate the new driver.

> [!NOTE]
> The Xbox button on the controller may flash. Make sure Bluetooth is disabled so that the controller does not connect to the PC via Bluetooth.

- [ ] Step completed

## 3. Convert the firmware

- Open [DriftGuard](https://driftguard.app/) and select the **XBOX** tab.
- Click **Click here to connect**, select **Controller**, and click **Connect**.
- To reveal the hidden options on the website, press the following buttons simultaneously:

`LB` + `LT` + `RB` + `RT` + `START` (the right-hand Menu button ☰) + `Y`

![Hidden options](screenshots/4.jpg)

- Go to **Tuning → Firmware → Firmware Conversion** and click the red **Convert** button.
- Click **Next**, then click **Convert** again.
- Wait for the process to complete (1/2).
- Click **Reconnect**, select **Controller** in the browser, and click **Connect**.
- Wait for the process to complete (2/2).

- [ ] Step completed

## 4. Install an older version of Xbox Accessories

- Download [xbox-accessories_2411-2411.14001.0.appxbundle](files/xbox-accessories_2411-2411.14001.0.appxbundle).
- Open Windows Settings and go to **Apps → Installed apps → Xbox Accessories**.
- Click **… → Advanced options**.
- In the Reset section, click **Reset**, then click **Reset** again to confirm.
- Click **Uninstall**, then click **Uninstall** again to confirm.

> [!IMPORTANT]
> Disconnect your PC from the internet (Ethernet or Wi-Fi).

- Install `xbox-accessories_2411-2411.14001.0.appxbundle`.
- Open Xbox Accessories. The only option is **Update required → Continue**.

![Update required](screenshots/9.jpg)

![Xbox Accessories](screenshots/9-.jpg)

- Wait for the update to complete.
- Once the update is complete, you can reconnect your PC to the internet.

![Xbox Accessories](screenshots/Screenshot_3.jpg)

- [ ] Step completed

## 5. Test the sticks (optional)

I recommend visiting [ControllerTest — Stick Drift Test](https://controllertest.io/stick-drift-test/) to check how the sticks behave before calibrating them on another website.

- Test the sticks.
- Take a screenshot of the results for later comparison.

- [ ] Step completed

## 6. Calibrate the sticks

If you need to calibrate the sticks again or something did not work correctly the first time, return to this step. There is no need to repeat the firmware conversion if it was already completed successfully.

- Run `zadig-2.9.exe` again.
- Select **Options → List All Devices**.

![List All Devices](screenshots/2-.jpg)

- With the controller connected via USB, select **Controller**.
- To the right of the arrow, select **WinUSB (v6.1.7600.16385)** and click **Replace Driver**.

![Replace Driver](screenshots/2.jpg)

- Wait for the process to complete. If Windows asks you to restart, postpone the restart.
- Physically unplug the controller's USB cable and reconnect it to your PC.
- Open [DriftGuard](https://driftguard.app/) and select the **XBOX** tab.
- Click **Click here to connect → Controller → Connect**.
- Calibrate everything you need.

![Calibration](screenshots/999.jpg)

- [ ] Step completed

## 7. Remove the WinUSB driver

- Press `Win + X` and open **Device Manager**.

![Device Manager](screenshots/99999.jpg)

<!-- TODO: add verified steps for removing WinUSB and restoring the default Xbox driver. -->

- [ ] Step completed

## Source

<details>
<summary>🎬 Original YouTube video tutorial</summary>

I used this video as the basis for my own guide with screenshots.

[Watch the video on YouTube](YOUTUBE_VIDEO_URL)

</details>

