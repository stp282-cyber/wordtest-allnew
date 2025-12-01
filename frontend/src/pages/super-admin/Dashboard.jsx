import React from 'react';
import { Building2, Users, DollarSign, Activity, Server } from 'lucide-react';
import Card from '../../components/common/Card';
import Button from '../../components/common/Button';

const StatCard = ({ icon: Icon, label, value, color }) => (
    <Card className={`flex items-center p-5 border-2 border-black shadow-neo ${color}`}>
        <div className="w-12 h-12 bg-black border-2 border-white flex items-center justify-center mr-4 shadow-sm">
            <Icon className="w-6 h-6 text-white" />
        </div>
        <div className="bg-white px-3 py-1 border-2 border-black shadow-neo-sm -rotate-2">
            <p className="text-xs font-bold uppercase tracking-wider text-slate-500">{label}</p>
            <h3 className="text-2xl font-black text-black">{value}</h3>
        </div>
    </Card>
);

const Dashboard = () => {
    return (
        <div className="space-y-8">
            {/* Header */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-white border-4 border-black p-6 shadow-neo-lg">
                <div>
                    <h1 className="text-4xl font-black text-black mb-1 uppercase italic">Super Admin</h1>
                    <p className="text-slate-600 font-bold font-mono">Platform Overview & Management</p>
                </div>
                <div className="flex gap-3">
                    <Button variant="secondary" className="border-2 border-black shadow-neo hover:shadow-neo-lg">
                        System Logs
                    </Button>
                    <Button className="shadow-neo hover:shadow-neo-lg bg-black text-white hover:bg-slate-800 border-white">
                        <Building2 className="w-5 h-5 mr-2" /> New Academy
                    </Button>
                </div>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                <StatCard icon={Building2} label="Total Academies" value="42" color="bg-blue-200" />
                <StatCard icon={Users} label="Total Users" value="1,205" color="bg-purple-200" />
                <StatCard icon={DollarSign} label="Monthly Revenue" value="$12.5k" color="bg-green-200" />
                <StatCard icon={Activity} label="System Load" value="24%" color="bg-red-200" />
            </div>

            {/* Recent Academies & System Status */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <div className="space-y-6">
                    <h2 className="text-2xl font-black text-black uppercase border-b-4 border-black inline-block pr-4">Recent Academies</h2>
                    <div className="space-y-4">
                        {[1, 2, 3, 4].map((item) => (
                            <div key={item} className="neo-card flex items-center p-4 hover:bg-slate-50 transition-colors">
                                <div className="w-10 h-10 bg-slate-200 border-2 border-black flex items-center justify-center font-bold mr-4">
                                    A{item}
                                </div>
                                <div className="flex-1">
                                    <h4 className="font-bold text-black uppercase">Academy Name {item}</h4>
                                    <p className="text-sm font-bold text-slate-500 font-mono">Plan: Premium • 150 Students</p>
                                </div>
                                <div className="text-right">
                                    <span className="inline-block px-2 py-1 border-2 border-black bg-green-400 text-xs font-black uppercase shadow-neo-sm">
                                        Active
                                    </span>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="space-y-6">
                    <h2 className="text-2xl font-black text-black uppercase border-b-4 border-black inline-block pr-4">System Status</h2>
                    <Card className="border-4 border-black shadow-neo-lg bg-white p-6 space-y-6">
                        <div className="flex items-center justify-between">
                            <div className="flex items-center">
                                <Server className="w-6 h-6 mr-3 text-black" />
                                <span className="font-bold text-lg">API Server</span>
                            </div>
                            <span className="px-3 py-1 bg-green-500 text-white font-black border-2 border-black shadow-neo-sm">ONLINE</span>
                        </div>
                        <div className="flex items-center justify-between">
                            <div className="flex items-center">
                                <Activity className="w-6 h-6 mr-3 text-black" />
                                <span className="font-bold text-lg">Database</span>
                            </div>
                            <span className="px-3 py-1 bg-green-500 text-white font-black border-2 border-black shadow-neo-sm">ONLINE</span>
                        </div>
                        <div className="w-full bg-slate-100 h-32 border-2 border-black flex items-center justify-center font-mono text-slate-400">
                            [Graph Placeholder]
                        </div>
                    </Card>
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
