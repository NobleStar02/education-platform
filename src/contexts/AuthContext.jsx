import { createContext, useContext, useState, useEffect } from 'react';
import {
    createUserWithEmailAndPassword,
    signInWithEmailAndPassword,
    signInWithPopup,
    signOut as firebaseSignOut,
    onAuthStateChanged
} from 'firebase/auth';
import { auth, googleProvider, appleProvider } from '../config/firebase';

const AuthContext = createContext({});

export const useAuth = () => {
    const context = useContext(AuthContext);
    if (!context) {
        throw new Error('useAuth must be used within AuthProvider');
    }
    return context;
};

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [isGuest, setIsGuest] = useState(false);

    useEffect(() => {
        const unsubscribe = onAuthStateChanged(auth, (user) => {
            if (!isGuest) {
                setUser(user);
            }
            setLoading(false);
        });

        return unsubscribe;
    }, [isGuest]);

    const signup = async (email, password) => {
        try {
            setError(null);
            const result = await createUserWithEmailAndPassword(auth, email, password);
            return result.user;
        } catch (error) {
            console.error('Signup error:', error);
            setError(error.message);
            throw error;
        }
    };

    const login = async (email, password) => {
        try {
            setError(null);
            const result = await signInWithEmailAndPassword(auth, email, password);
            return result.user;
        } catch (error) {
            console.error('Login error:', error);
            setError(error.message);
            throw error;
        }
    };

    const signInWithGoogle = async () => {
        try {
            setError(null);
            const result = await signInWithPopup(auth, googleProvider);
            return result.user;
        } catch (error) {
            console.error('Google sign in error:', error);
            setError(error.message);
            throw error;
        }
    };

    const signInWithApple = async () => {
        try {
            setError(null);
            const result = await signInWithPopup(auth, appleProvider);
            return result.user;
        } catch (error) {
            console.error('Apple sign in error:', error);
            setError(error.message);
            throw error;
        }
    };

    const loginAsGuest = () => {
        setIsGuest(true);
        setUser({
            uid: 'guest-user-123',
            email: 'misafir@kodegitim.com',
            displayName: 'Misafir Öğrenci',
            photoURL: null,
            isAnonymous: true
        });
    };

    const signOut = async () => {
        try {
            setError(null);
            if (isGuest) {
                setIsGuest(false);
                setUser(null);
            } else {
                await firebaseSignOut(auth);
            }
        } catch (error) {
            console.error('Sign out error:', error);
            setError(error.message);
            throw error;
        }
    };

    const value = {
        user,
        loading,
        error,
        signup,
        login,
        signInWithGoogle,
        signInWithApple,
        loginAsGuest,
        signOut
    };

    return (
        <AuthContext.Provider value={value}>
            {!loading && children}
        </AuthContext.Provider>
    );
};
