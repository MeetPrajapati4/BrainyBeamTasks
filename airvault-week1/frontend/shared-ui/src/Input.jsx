import React from 'react';
export const Input=({label,...props})=><label className="d-block mb-3">{label}<input className="form-control mt-2" required {...props}/></label>;
