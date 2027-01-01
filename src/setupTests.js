import '@testing-library/jest-dom';

// Provide IntersectionObserver support in the JSDOM test environment.
class IntersectionObserverMock {
  observe() {}

  unobserve() {}

  disconnect() {}

  takeRecords() {
    return [];
  }
}

global.IntersectionObserver = IntersectionObserverMock;