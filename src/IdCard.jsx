import React from 'react'
import './id-Card.css';
const IdCard = (props) => {
  return (
    <div className="id-card">
        <img src={props.picture} alt="picture of male"/>
        <ul>
            <li>
                <b>First Name:</b> {props.firstName}
            </li>
            <li>
                <b>Last Name:</b> {props.lastName}
            </li>
            <li>
                <b>Birth:</b> {props.birth.toDateString()}
            </li>
            <li>
                <b>Height:</b> {props.height}
            </li>
        </ul>
    </div>
  )
};

export default IdCard