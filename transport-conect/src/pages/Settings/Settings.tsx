import { useState } from 'react';
import { Header } from '../../components/Header/Header';
import { AnimatedPage, itemVariants } from '../../components/AnimatedPage/AnimatedPage';
import { motion } from 'framer-motion';
import { useToast } from '../../context/ToastContext';

export function Settings() {
  const [notifEnabled, setNotifEnabled] = useState(true);
  const { addToast } = useToast();

  return (
    <AnimatedPage>
      <div className="dashboard-layout">
        <Header title="Settings" subtitle="Configure your transport hub" liveCount={0} />
        <div className="dashboard-content">
          <motion.div className="panel-card" style={{ gridColumn: '1 / -1' }} variants={itemVariants} initial="hidden" animate="visible" custom={0}>
            <div className="settings-section">
              <h3 className="settings-heading">Profile</h3>
              <div className="settings-row"><span>Name</span><span>Sarah Mitchell</span></div>
              <div className="settings-row"><span>Email</span><span>sarah@maplewood.edu</span></div>
              <div className="settings-row"><span>Role</span><span>Administrator</span></div>
            </div>
            <div className="settings-section">
              <h3 className="settings-heading">Preferences</h3>
              <div className="settings-row">
                <span>Push Notifications</span>
                <button
                  className={`toggle ${notifEnabled ? 'toggle-on' : ''}`}
                  onClick={() => {
                    setNotifEnabled(!notifEnabled);
                    addToast(`Notifications ${notifEnabled ? 'disabled' : 'enabled'}`, 'success');
                  }}
                >
                  <span className="toggle-knob" />
                </button>
              </div>
              <div className="settings-row"><span>Language</span><span>English</span></div>
              <div className="settings-row"><span>Timezone</span><span>EST (UTC-5)</span></div>
            </div>
            <div className="settings-section">
              <h3 className="settings-heading">Account</h3>
              <div className="settings-row">
                <span>Password</span>
                <button className="btn btn-secondary btn-sm" onClick={() => addToast('Password reset email sent', 'success')}>Change</button>
              </div>
              <div className="settings-row">
                <span>Export all data</span>
                <button className="btn btn-secondary btn-sm" onClick={() => addToast('Data export started', 'success')}>Export</button>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </AnimatedPage>
  );
}
