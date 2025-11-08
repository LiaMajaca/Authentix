import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

const supabase = createClient(supabaseUrl, supabaseAnonKey);

interface SellerProfile {
  id?: string;
  user_id: string;
  name: string;
  takealot_store_id: string;
  email: string;
  wallet_address: string;
  delivery_stats_success_rate: number;
  trust_score: number;
  has_trust_badge: boolean;
}

export const createSellerProfile = async (profileData: SellerProfile) => {
  console.log("createSellerProfile called with:", profileData);
  const { data, error } = await supabase
    .from('sellers')
    .insert([profileData])
    .select();

  if (error) {
    console.error("Error creating seller profile:", error);
    throw new Error(error.message);
  }
  return data ? data[0] : null;
};

export const submitVerification = async (verificationData: any) => {
  console.log("submitVerification called with:", verificationData);
  // Simulate API call - In a real scenario, this would interact with a verification service or table
  return { success: true };
};

export const getSellerByWallet = async (walletAddress: string) => {
  console.log("getSellerByWallet called with:", walletAddress);
  const { data, error } = await supabase
    .from('sellers')
    .select('id, name, takealot_store_id, trust_score, has_trust_badge, delivery_stats_success_rate')
    .eq('wallet_address', walletAddress)
    .single();

  if (error && error.code !== 'PGRST116') { // PGRST116 means no rows found
    console.error("Error fetching seller by wallet:", error);
    throw new Error(error.message);
  }
  return data;
};

export const getSellerTransactions = async (sellerId: string) => {
  console.log("getSellerTransactions called with:", sellerId);
  // Simulate fetching transactions - In a real scenario, this would fetch from a transactions table
  return [];
};

export const getSellerRewards = async (sellerId: string) => {
  console.log("getSellerRewards called with:", sellerId);
  // Simulate fetching rewards - In a real scenario, this would fetch from a rewards table
  return [];
};