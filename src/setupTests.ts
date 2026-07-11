import '@testing-library/jest-dom';

// Mock matchMedia
Object.defineProperty(window, 'matchMedia', {
  writable: true,
  value: (query: string) => ({
    matches: false,
    media: query,
    onchange: null,
    addListener: () => {},
    removeListener: () => {},
    addEventListener: () => {},
    removeEventListener: () => {},
    dispatchEvent: () => false,
  }),
});

// Mock SpeechSynthesis
class MockSpeechSynthesis {
  paused = false;
  pending = false;
  speaking = false;
  cancel = () => {};
  speak = () => {};
  pause = () => {};
  resume = () => {};
  getVoices = () => [];
}

class MockSpeechSynthesisUtterance {
  text = "";
  lang = "";
  onend = null;
  onerror = null;
  constructor(text?: string) {
    this.text = text || "";
  }
}

Object.defineProperty(window, 'speechSynthesis', {
  writable: true,
  value: new MockSpeechSynthesis(),
});

Object.defineProperty(window, 'SpeechSynthesisUtterance', {
  writable: true,
  value: MockSpeechSynthesisUtterance,
});

// Mock SpeechRecognition
class MockSpeechRecognition {
  continuous = false;
  interimResults = false;
  lang = "";
  onstart = null;
  onresult = null;
  onerror = null;
  onend = null;
  start = () => {
    if (this.onstart) (this as any).onstart();
  };
  stop = () => {
    if (this.onend) (this as any).onend();
  };
  abort = () => {
    if (this.onend) (this as any).onend();
  };
}

Object.defineProperty(window, 'SpeechRecognition', {
  writable: true,
  value: MockSpeechRecognition,
});

Object.defineProperty(window, 'webkitSpeechRecognition', {
  writable: true,
  value: MockSpeechRecognition,
});

// Mock ResizeObserver
class MockResizeObserver {
  observe() {}
  unobserve() {}
  disconnect() {}
}

Object.defineProperty(window, 'ResizeObserver', {
  writable: true,
  value: MockResizeObserver,
});

// Mock Google Maps
(global as any).google = {
  maps: {
    Map: class {},
    LatLng: class {},
    Marker: class {},
    InfoWindow: class {},
    MapTypeId: {
      ROADMAP: 'roadmap',
    },
    places: {
      Autocomplete: class {},
    },
  },
};
