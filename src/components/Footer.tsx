import React from 'react';

const Footer = () => {
    return (
        <footer className="w-full py-12 px-4 border-t border-zinc-100 dark:border-zinc-800 bg-white dark:bg-black">
            <div className="max-w-4xl mx-auto text-center">
                <div className="space-y-6">
                    <div className="text-zinc-500 dark:text-zinc-400">
                        <h3 className="text-xs font-bold text-zinc-900 dark:text-zinc-100 uppercase tracking-widest mb-4">Legal Disclaimer</h3>
                        <ul className="text-sm space-y-2 list-none">
                            <li>• This test is for educational purposes only</li>
                            <li>• Not an official IQ assessment</li>
                            <li>• No medical or psychological claims</li>
                        </ul>
                    </div>
                    <div className="pt-6 border-t border-zinc-50 dark:border-zinc-900">
                        <p className="text-xs text-zinc-400 dark:text-zinc-500 font-medium tracking-tight">
                            © {new Date().getFullYear()} IQ Test Pro. All rights reserved.
                        </p>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
