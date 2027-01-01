import React from 'react';
import {Button} from './Button.jsx';
export function Modal({onClose}){const ref=React.useRef();React.useEffect(()=>{ref.current.showModal()},[]);return <dialog ref={ref} onCancel={onClose} aria-label="About trade access"><h2>Built for your trade.</h2><p>AirVault is the digital platform of Advanced Air Parts Pty Ltd, serving licensed Australian tradespeople from Guildford, NSW 2161. The platform is being developed to bring HVAC spare parts ordering, trade pricing and dispatch together across web and mobile.</p><Button onClick={onClose}>Got it</Button></dialog>}
