import { useState, useEffect } from 'react';
import './App.css';

function App() {
  const [selectedMachine, setSelectedMachine] = useState(null);
  const [dispensing, setDispensing] = useState(false);
  const [showSelection, setShowSelection] = useState(false);
  const [paymentStatus, setPaymentStatus] = useState(null); // 'processing', 'success'
  const [showPaymentModal, setShowPaymentModal] = useState(false);
  const [paymentCompleted, setPaymentCompleted] = useState(false);

  // Reset payment state when page reloads/refreshes
  useEffect(() => {
    // Add event listener for page refresh
    const handleBeforeUnload = () => {
      // Clear state on refresh (this won't actually persist but is good practice)
      setPaymentCompleted(false);
      setPaymentStatus(null);
      setShowPaymentModal(false);
      setDispensing(false);
    };

    window.addEventListener('beforeunload', handleBeforeUnload);

    return () => {
      window.removeEventListener('beforeunload', handleBeforeUnload);
    };
  }, []);

  // Steam animation for header
  useEffect(() => {
    const interval = setInterval(() => {
      const steam = document.createElement('div');
      steam.classList.add('steam');
      steam.style.left = `${Math.random() * 100}%`;
      const steamContainer = document.querySelector('.steam-container');
      if (steamContainer) {
        steamContainer.appendChild(steam);
        setTimeout(() => {
          if (steamContainer.contains(steam)) {
            steamContainer.removeChild(steam);
          }
        }, 3000);
      }
    }, 500);
    
    return () => clearInterval(interval);
  }, []);

  const handleMachineSelect = (type) => {
    // Reset payment and dispensing states when selecting a new machine
    setSelectedMachine(type);
    setShowSelection(true);
    setPaymentStatus(null);
    setShowPaymentModal(false);
    setDispensing(false);
    setPaymentCompleted(false);
    
    // Scroll to selection screen
    setTimeout(() => {
      const selectionScreen = document.getElementById('selection-screen');
      if (selectionScreen) {
        selectionScreen.scrollIntoView({ behavior: 'smooth' });
      }
    }, 100);
  };

  const handleDispense = () => {
    // Show payment modal first
    setShowPaymentModal(true);
    setPaymentStatus('processing');
    setPaymentCompleted(false);
    
    // Simulate payment processing
    setTimeout(() => {
      // Payment successful
      setPaymentStatus('success');
      
      // Start dispensing after payment is successful
      setTimeout(() => {
        setShowPaymentModal(false);
        setDispensing(true);
        
        // Finish dispensing after animation
        setTimeout(() => {
          setDispensing(false);
          setPaymentCompleted(true); // Mark payment as completed after dispensing
        }, 3000);
      }, 1000);
    }, 5000);
  };

  return (
    <div className="App">
      <header className="header">
        <div className="steam-container"></div>
        <h1 className="title">Coffee & Tea Vending Machine</h1>
        <p className="subtitle">Select your vending machine</p>
      </header>

      <div className="main-container">
        {/* Main Selection Cards */}
        <div className="cards-container">
          <div className="card coffee-card" onClick={() => handleMachineSelect('coffee')}>
            <div className="card-overlay"></div>
            <div className="card-content">
              <div className="icon-container">
               
              </div>
              <h2>Coffee Machine</h2>
              <p>Espresso, Cappuccino, Latte & more</p>
              <button className="select-btn">Select</button>
            </div>
          </div>

          <div className="card tea-card" onClick={() => handleMachineSelect('tea')}>
            <div className="card-overlay"></div>
            <div className="card-content">
              <div className="icon-container">
                
              </div>
              <h2>Tea Machine</h2>
              <p>Green, Black, Herbal & more</p>
              <button className="select-btn">Select</button>
            </div>
          </div>
        </div>

        {/* Selection Screen */}
        {showSelection && (
          <div id="selection-screen" className="selection-screen">
            <h2>{selectedMachine === 'coffee' ? 'Coffee' : 'Tea'} Vending Machine</h2>
            
            <div className="machine-display">
              <div className={`machine-screen ${selectedMachine}-screen`}>
                {showPaymentModal ? (
                  <div className="payment-modal">
                    <div className="payment-content">
                      {paymentStatus === 'processing' ? (
                        <div className="payment-processing">
                          <div className="payment-loader"></div>
                          <p className="payment-text">Initiating payment...</p>
                          <p className="payment-subtext">Please wait, this will take a few seconds</p>
                        </div>
                      ) : (
                        <div className="payment-success">
                          <div className="checkmark-circle">
                            <div className="checkmark-stem"></div>
                            <div className="checkmark-kick"></div>
                          </div>
                          <p className="payment-text success">Payment Successful!</p>
                          <p className="payment-subtext">Preparing your {selectedMachine}...</p>
                        </div>
                      )}
                    </div>
                  </div>
                ) : dispensing ? (
                  <div className="dispensing-animation">
                    <div className="cup-large">
                      <div className="liquid-animation"></div>
                      <div className="steam-animation"></div>
                    </div>
                    <p className="dispensing-text">Dispensing your {selectedMachine}...</p>
                  </div>
                ) : paymentCompleted ? (
                  <div className="payment-completed">
                    <div className="checkmark-circle large">
                      <div className="checkmark-stem"></div>
                      <div className="checkmark-kick"></div>
                    </div>
                    <div className="completed-cup">
                      <div className="cup-large">
                        <div className="liquid-static"></div>
                        <div className="steam-animation"></div>
                      </div>
                    </div>
                    <p className="completed-message">Payment Completed</p>
                    <p className="completed-submessage">Your {selectedMachine} is ready!</p>
                    <button 
                      className="order-again-button"
                      onClick={() => setPaymentCompleted(false)}
                    >
                      Order Again
                    </button>
                  </div>
                ) : (
                  <div className="machine-interface">
                    <p className="machine-message">Press the button to dispense your {selectedMachine}</p>
                    <button 
                      className={`dispense-button ${selectedMachine}-button`} 
                      onClick={handleDispense}
                      disabled={dispensing}
                    >
                      <span className="button-icon">💳</span>
                      Pay and Dispense {selectedMachine === 'coffee' ? 'Coffee' : 'Tea'}
                    </button>
                    <div className="price-tag">₹2.50</div>
                  </div>
                )}
              </div>
            </div>
            
            <button 
              className="back-button" 
              onClick={() => {
                setSelectedMachine(null);
                setShowSelection(false);
              }}
            >
              Back to Selection
            </button>
          </div>
        )}
      </div>
      
      <footer className="footer">
        <p>&copy; 2025 Coffee & Tea Vending Machine</p>
      </footer>
    </div>
  );
}

export default App;
