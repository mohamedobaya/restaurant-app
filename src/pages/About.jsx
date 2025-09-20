import React from 'react'
import { Link, Outlet } from 'react-router'

export default function About() {
    return (
        <div className="m-10 text-5xl flex">
            <div className="navigator">
                <div>
                    <Link to="/about" className="p-5">
                        About
                    </Link>
                </div>
                <div className="my-5 mr-auto">
                    <ul className="menu bg-base-200 text-base-content min-h-full w-80">
                        <li>
                            <Link to="company" className="p-5">
                                About Company
                            </Link>
                        </li>
                        <li>
                            <Link to="people" className="p-5">
                                About People
                            </Link>
                        </li>
                    </ul>
                </div>
            </div>
            <div>
                <Outlet />
            </div>

        </div>
    )
}
