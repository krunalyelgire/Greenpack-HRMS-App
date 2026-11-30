# GREENPACK HRMS — Native iPhone App

This is a separate React Native / Expo iOS app project kept in the ios-app folder. It does not replace or modify the existing HRMS website files.

## Current starter scope

- Native iPhone sign-in screen using the existing HRMS login endpoint.
- Initial employee dashboard shell.
- Attendance, Leave, Payslip, and My Profile tiles are placeholders until each existing HRMS action is connected and tested.

## Cloud build

The project uses Expo SDK 58 and Expo Build (formerly EAS Build). A Mac is not required for cloud builds.

## Apple installation requirements

A cloud build can create iOS simulator artifacts without an Apple Developer membership, but an app intended to install on a physical iPhone needs Apple signing credentials. Development/ad hoc distribution and App Store/TestFlight distribution require the appropriate Apple Developer Program membership and provisioning.

## Important

- The existing website and Apps Script backend are not changed by this folder.
- Do not commit Apple passwords, certificates, provisioning profiles, Expo access tokens, or employee passwords.
- The bundle identifier in app.json is provisional and must be checked in the Greenpack Apple Developer account before release.
