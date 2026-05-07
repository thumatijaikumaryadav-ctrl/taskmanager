import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const signupSchema = z.object({
  name: z.string().min(1),
  email: z.string().email(),
  password: z.string().min(6),
});

const Signup = () => {
  const { signup } = useAuth();
  const { register, handleSubmit, formState: { errors } } = useForm({
    resolver: zodResolver(signupSchema),
  });
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const onSubmit = async (data) => {
    try {
      await signup(data);
      navigate('/dashboard');
    } catch (err) {
      setError(err.response?.data?.message || 'Unable to create account');
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50 px-4">
      <form onSubmit={handleSubmit(onSubmit)} className="w-full max-w-md rounded bg-white p-8 shadow-lg">
        <h2 className="text-3xl font-semibold mb-6 text-center">Create account</h2>
        {error && <p className="mb-4 rounded border border-red-200 bg-red-50 p-3 text-red-700">{error}</p>}
        <input {...register('name')} type="text" placeholder="Name" className="mb-3 w-full rounded border px-4 py-3" />
        {errors.name && <p className="text-sm text-red-500">{errors.name.message}</p>}
        <input {...register('email')} type="email" placeholder="Email" className="mb-3 w-full rounded border px-4 py-3" />
        {errors.email && <p className="text-sm text-red-500">{errors.email.message}</p>}
        <input {...register('password')} type="password" placeholder="Password" className="mb-3 w-full rounded border px-4 py-3" />
        {errors.password && <p className="text-sm text-red-500">{errors.password.message}</p>}
        <button type="submit" className="mt-4 w-full rounded bg-slate-900 px-4 py-3 text-white">Sign up</button>
        <p className="mt-5 text-center text-sm text-slate-600">
          Already have an account? <Link className="text-slate-900 font-semibold" to="/login">Login</Link>
        </p>
      </form>
    </div>
  );
};

export default Signup;