import React from 'react'
import './Header.css'

export default function Header() {
    return (
        <div>
            <div className='header'>
                <h2>Exclusive</h2>
                <nav>
                    <a href="#">Home</a>
                    <a href="#">Contact</a>
                    <a href="#">About</a>
                    <a href="#">Sign Up</a>
                </nav>
                <div className='group'>
                    <div className='search'>
                        <input type="text" name="" id="" placeholder='What are you looking for?' />
                    </div>
                    <div className='icons'>
                        <i class="fa-solid fa-heart"></i>
                        <i class="fa-solid fa-cart-shopping"></i>
                        <i class="fa-solid fa-user"></i>
                    </div>
                </div>
            </div>

        </div>
    )
}
