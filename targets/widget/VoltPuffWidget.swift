import SwiftUI
import WidgetKit
import UIKit

// MARK: - Shared data (written by the React Native app via ExtensionStorage)

private let appGroup = "group.com.voltpuff.app"
private let snapshotKey = "voltpuff.snapshot"

struct VoltSnapshot: Codable {
  var level: Int
  var charging: Bool
  var mood: String       // charging | happy | cozy | sleepy | snoozing
  var moodText: String   // "Mochi is feeling cozy"
  var petId: String      // cat | bunny | chick | fox | panda | pup
  var petName: String
  var themeId: String

  static let placeholder = VoltSnapshot(level: 78, charging: false, mood: "cozy", moodText: "Mochi is feeling cozy", petId: "cat", petName: "Mochi", themeId: "lavender")

  static func load() -> VoltSnapshot {
    var snap = placeholder
    if let raw = UserDefaults(suiteName: appGroup)?.string(forKey: snapshotKey),
       let data = raw.data(using: .utf8),
       let decoded = try? JSONDecoder().decode(VoltSnapshot.self, from: data) {
      snap = decoded
    }
    // Prefer the live device level when WidgetKit lets us read it, so the widget is never stale.
    UIDevice.current.isBatteryMonitoringEnabled = true
    let live = UIDevice.current.batteryLevel
    if live >= 0 {
      let pct = Int((live * 100).rounded())
      let state = UIDevice.current.batteryState
      snap.level = pct
      snap.charging = state == .charging || state == .full
      snap.mood = Self.mood(level: pct, charging: snap.charging)
      snap.moodText = "\(snap.petName) is \(Self.phrase(snap.mood))"
    }
    return snap
  }

  // 80–100 happy · 50–79 cozy · 20–49 sleepy · 0–19 snoozing
  static func mood(level: Int, charging: Bool) -> String {
    if charging { return "charging" }
    if level >= 80 { return "happy" }
    if level >= 50 { return "cozy" }
    if level >= 20 { return "sleepy" }
    return "snoozing"
  }
  static func phrase(_ mood: String) -> String {
    switch mood {
    case "charging": return "feeling super charged"
    case "happy": return "feeling happy"
    case "cozy": return "feeling cozy"
    case "sleepy": return "feeling sleepy"
    default: return "snoozing"
    }
  }

  var petImage: String { mood == "snoozing" ? "pet_\(petId)_dim" : "pet_\(petId)" }
  var fraction: Double { Double(max(0, min(100, level))) / 100 }
}

// MARK: - Timeline

struct VoltEntry: TimelineEntry {
  let date: Date
  let snapshot: VoltSnapshot
}

struct VoltProvider: TimelineProvider {
  func placeholder(in context: Context) -> VoltEntry { VoltEntry(date: .now, snapshot: .placeholder) }
  func getSnapshot(in context: Context, completion: @escaping (VoltEntry) -> Void) {
    completion(VoltEntry(date: .now, snapshot: context.isPreview ? .placeholder : .load()))
  }
  func getTimeline(in context: Context, completion: @escaping (Timeline<VoltEntry>) -> Void) {
    let entry = VoltEntry(date: .now, snapshot: .load())
    completion(Timeline(entries: [entry], policy: .after(Date().addingTimeInterval(15 * 60))))
  }
}

// MARK: - Palette (matches theme tokens)

private let ink = Color(red: 0x1E / 255, green: 0x12 / 255, blue: 0x40 / 255)
private let body = Color(red: 0x4B / 255, green: 0x3A / 255, blue: 0x78 / 255)
private let track = Color(red: 0xED / 255, green: 0xE6 / 255, blue: 0xFB / 255)
private let barStart = Color(red: 0x8B / 255, green: 0x5C / 255, blue: 0xF6 / 255)
private let barEnd = Color(red: 0x5E / 255, green: 0xEA / 255, blue: 0xD4 / 255)
private let cardBg = Color.white.opacity(0.88)
private let lavenderSky = LinearGradient(colors: [Color(red: 0.84, green: 0.78, blue: 0.99), Color(red: 0.95, green: 0.88, blue: 0.98)], startPoint: .top, endPoint: .bottom)

private func rounded(_ size: CGFloat) -> Font { .system(size: size, weight: .bold, design: .rounded) }

struct MiniBattery: View {
  let fraction: Double
  var body: some View {
    HStack(spacing: 1) {
      RoundedRectangle(cornerRadius: 4).stroke(ink, lineWidth: 2.5)
        .frame(width: 30, height: 15)
        .overlay(alignment: .leading) {
          RoundedRectangle(cornerRadius: 1).fill(barEnd).frame(width: max(2, 22 * fraction), height: 8).padding(.leading, 2.5)
        }
      RoundedRectangle(cornerRadius: 1).fill(ink).frame(width: 3, height: 7)
    }
  }
}

// MARK: - Home-screen widgets

struct SmallView: View {
  let s: VoltSnapshot
  var body: some View {
    VStack(spacing: 4) {
      Image(s.petImage).resizable().scaledToFit().frame(maxHeight: 72)
      Spacer(minLength: 0)
      HStack {
        Text("\(s.level)%").font(rounded(32)).foregroundStyle(ink).minimumScaleFactor(0.7)
        Spacer(minLength: 2)
        MiniBattery(fraction: s.fraction)
      }
    }
    .padding(2)
  }
}

struct MediumView: View {
  let s: VoltSnapshot
  var body: some View {
    HStack(spacing: 8) {
      Image(s.petImage).resizable().scaledToFit().frame(width: 124)
      VStack(alignment: .leading, spacing: 6) {
        Text("VoltPuff").font(.system(size: 13, weight: .heavy, design: .rounded)).foregroundStyle(body)
        Text("\(s.level)%\(s.charging ? " ⚡" : "")").font(rounded(40)).foregroundStyle(ink).minimumScaleFactor(0.6).lineLimit(1)
        GeometryReader { geo in
          ZStack(alignment: .leading) {
            Capsule().fill(track)
            Capsule().fill(LinearGradient(colors: [barStart, barEnd], startPoint: .leading, endPoint: .trailing))
              .frame(width: max(6, geo.size.width * s.fraction))
          }
        }.frame(height: 8)
        Text(s.moodText).font(.system(size: 13, weight: .bold, design: .rounded)).foregroundStyle(ink).lineLimit(1).minimumScaleFactor(0.7)
      }
    }
  }
}

// MARK: - Lock-screen widgets

struct CircularView: View {
  let s: VoltSnapshot
  var body: some View {
    Gauge(value: s.fraction) {
      Image(systemName: s.charging ? "bolt.fill" : "battery.100")
    } currentValueLabel: {
      Text("\(s.level)").font(.system(size: 18, weight: .bold, design: .rounded))
    }
    .gaugeStyle(.accessoryCircular)
  }
}

struct RectangularView: View {
  let s: VoltSnapshot
  var body: some View {
    HStack(spacing: 8) {
      Image(s.petImage).resizable().scaledToFit().frame(width: 40).widgetAccentable(false)
      VStack(alignment: .leading, spacing: 0) {
        Text("\(s.level)%").font(.system(size: 18, weight: .bold, design: .rounded))
        Text(s.moodText).font(.system(size: 11, weight: .semibold, design: .rounded)).lineLimit(1)
      }
    }
  }
}

struct VoltView: View {
  @Environment(\.widgetFamily) var family
  let entry: VoltEntry
  var body: some View {
    switch family {
    case .systemSmall: SmallView(s: entry.snapshot)
    case .systemMedium: MediumView(s: entry.snapshot)
    case .accessoryCircular: CircularView(s: entry.snapshot)
    case .accessoryRectangular: RectangularView(s: entry.snapshot)
    case .accessoryInline: Text("\(entry.snapshot.petName) · \(entry.snapshot.level)%")
    default: SmallView(s: entry.snapshot)
    }
  }
}

struct VoltPuffWidget: Widget {
  let kind = "VoltPuffWidget"
  var body: some WidgetConfiguration {
    StaticConfiguration(kind: kind, provider: VoltProvider()) { entry in
      VoltView(entry: entry)
        .containerBackground(for: .widget) {
          // Home-screen widgets use the frosted white card; lock-screen ones draw on the system background.
          cardBg
        }
    }
    .configurationDisplayName("VoltPuff")
    .description("Your battery buddy and its mood, on the home and lock screen.")
    .supportedFamilies([.systemSmall, .systemMedium, .accessoryCircular, .accessoryRectangular, .accessoryInline])
  }
}
