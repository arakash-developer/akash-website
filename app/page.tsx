import DownloadButton, { VersionLabel } from '@/components/DownloadButton';
import { AndroidIcon, FeatureIcons, WindowsIcon } from '@/components/Icons';
import { asset, RELEASES_PAGE } from '@/lib/releases';

const FEATURES = [
  { icon: 'play', title: 'Start the TV remotely', text: 'Tap Start and YouTube TV opens full screen on the PC, on top of every other window. Cast from the YouTube app like a normal TV.' },
  { icon: 'clip', title: 'Clipboard sync', text: 'Copy on the PC, paste on the phone, and the other way round. Links open with one tap.' },
  { icon: 'file', title: 'Fast file transfer', text: "Send files to the PC's Downloads folder, or right-click any PC file and choose Send to AKASH TV. It lands on the phone by itself." },
  { icon: 'sound', title: 'Sound control', text: 'Change the PC volume, mute it, and pick which speaker or headphones play the sound.' },
  { icon: 'display', title: 'Choose the screen', text: 'Got two monitors or a TV over HDMI? Pick the display the TV opens on. It moves there live.' },
  { icon: 'power', title: 'Sleep, restart, power off', text: 'Put the PC to sleep or shut it down from the sofa, with a confirmation so nothing happens by accident.' },
  { icon: 'update', title: 'Updates itself', text: 'Both apps check for new versions and update from inside the app. No reinstalling.' },
  { icon: 'shield', title: 'Private by design', text: 'Everything stays on your home Wi-Fi. A secret key in your link keeps other people on the network out.' }
];

const STEPS = [
  { title: 'Install on the PC', text: <>Run <b>Akash-Setup.exe</b>. The red TV icon appears in the tray, next to the clock. If Windows asks about network access, allow it.</> },
  { title: 'Copy the phone link', text: <>Right-click the tray icon → <b>Copy phone link</b>. It looks like <code>http://192.168.1.103:8765/?key=…</code>. Send it to your phone.</> },
  { title: 'Connect the phone', text: <>Install the Android app, open it and paste the link. Tap <b>Start</b>, and YouTube TV opens on the PC.</> },
  { title: 'Link YouTube once', text: <>On the TV screen, link your phone&apos;s YouTube app with the code shown. After that, just tap Cast.</> }
];

const FAQ = [
  { q: 'Does it work outside my home Wi-Fi?', a: 'Not by default: phone and PC talk over your home network only, which keeps it private. You can reach it from anywhere with a private network app like Tailscale.' },
  { q: 'Is there an iPhone app?', a: 'Not yet. On an iPhone, open your PC link in Safari and choose Share → Add to Home Screen. You get the same remote, without automatic clipboard sync.' },
  { q: 'How do updates work?', a: 'The PC app checks for updates every two hours and downloads them in the background. Tap Update now on the phone page or in the tray menu. The Android app checks when you open it and installs with one tap.' },
  { q: 'Why does Windows or Android warn me when installing?', a: "Akash isn't sold through the Microsoft Store or Google Play, so the system shows a warning for any app it doesn't recognise yet. Download Akash only from this site or its GitHub releases." },
  { q: 'Can my PC wake up from sleep with the app?', a: "No. When the PC sleeps or is off, it can't hear the phone. Wake it with the keyboard or power button; Akash starts again by itself." },
  { q: 'Is my data sent anywhere?', a: 'No. The clipboard, files and controls go straight between your phone and your PC. The only internet calls are YouTube itself and the update check on GitHub.' }
];

export default function Home() {
  return (
    <>
      <header>
        <div className="wrap">
          <a className="brand" href="#"><img src={asset('/assets/logo.svg')} alt="" />Akash</a>
          <nav>
            <a href="#features">Features</a>
            <a href="#download">Download</a>
            <a href="#how">How it works</a>
            <a href="#faq">FAQ</a>
            <a className="cta" href="#download">Download</a>
          </nav>
        </div>
      </header>

      <main>
        <div className="hero">
          <div className="wrap">
            <img className="logo" src={asset('/assets/logo.svg')} alt="Akash logo" />
            <h1>YouTube TV on your PC.<br /><span>Your phone is the remote.</span></h1>
            <p className="lead">
              Akash turns any Windows PC into a big-screen TV. Start it, cast to it and control it from your phone, then move clipboard, files, sound and screens between the two.
            </p>
            <div className="dl">
              <DownloadButton platform="windows" variant="hero" />
              <DownloadButton platform="android" variant="hero" />
            </div>
            <p className="meta">Free · Updates itself · <a href={RELEASES_PAGE}>All releases</a></p>

            <div className="stage" aria-hidden="true">
              <div className="tv"><div className="screen"><div className="play" /></div></div>
              <div className="phone"><i className="p1" /><i className="p2" /><i className="p3" /><div className="bar"><i /><i /><i /><i /></div></div>
            </div>
          </div>
        </div>

        <section id="features">
          <div className="wrap">
            <h2>Everything from your phone</h2>
            <p className="sub">One app on the PC, one on the phone. Same Wi-Fi, no cables, no account to create.</p>
            <div className="grid">
              {FEATURES.map((f) => (
                <div className="card" key={f.title}>
                  <div className="ic">{FeatureIcons[f.icon]}</div>
                  <h3>{f.title}</h3>
                  <p>{f.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="download">
          <div className="wrap">
            <h2>Download Akash</h2>
            <p className="sub">Install the desktop app on the PC first, then the phone app. Both are free.</p>
            <div className="apps">
              <div className="app">
                <div className="head">
                  <WindowsIcon />
                  <div><h3>Akash for Windows</h3><VersionLabel platform="windows" fallback="Desktop app" /></div>
                </div>
                <ul>
                  <li>YouTube TV full screen, on the monitor you choose</li>
                  <li>Runs quietly in the tray and starts with Windows</li>
                  <li>Right-click any file → <b>Send to AKASH TV</b></li>
                  <li>Tray menu → <b>Copy phone link</b> to connect your phone</li>
                </ul>
                <DownloadButton platform="windows" variant="card" primary />
                <p className="req">Windows may show &quot;Windows protected your PC&quot; because the app is new. Choose <b>More info → Run anyway</b>.</p>
              </div>

              <div className="app">
                <div className="head">
                  <AndroidIcon />
                  <div><h3>Akash for Android</h3><VersionLabel platform="android" fallback="Phone app" /></div>
                </div>
                <ul>
                  <li>The full remote: Home, Clipboard, Files, Sound, Display, Power</li>
                  <li>Phone clipboard goes to the PC automatically</li>
                  <li>PC files download straight to your phone, no prompts</li>
                  <li><b>Share → Akash</b> from any app sends files or text to the PC</li>
                </ul>
                <DownloadButton platform="android" variant="card" primary />
                <p className="req">Android will ask to allow installing apps from your browser the first time. That&apos;s normal for apps outside the Play Store.</p>
              </div>
            </div>
          </div>
        </section>

        <section id="how">
          <div className="wrap">
            <h2>Set up in 3 minutes</h2>
            <p className="sub">PC and phone need to be on the same Wi-Fi.</p>
            <div className="steps">
              {STEPS.map((s) => (
                <div className="step" key={s.title}><h3>{s.title}</h3><p>{s.text}</p></div>
              ))}
            </div>
          </div>
        </section>

        <section id="faq">
          <div className="wrap">
            <h2>Questions</h2>
            <p className="sub">Short answers to what people ask most.</p>
            {FAQ.map((f) => (
              <details key={f.q}><summary>{f.q}</summary><p>{f.a}</p></details>
            ))}
          </div>
        </section>
      </main>

      <footer>
        <div className="wrap">
          <span>© {new Date().getFullYear()} Akash · Made by Atiqur Rahman Akash</span>
          <span><a href={RELEASES_PAGE}>Releases</a></span>
        </div>
      </footer>
    </>
  );
}
