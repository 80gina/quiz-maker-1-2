// Supabase 연결은 한 번만 만든다. 데이터와 로그인이 같은 연결을 쓴다.
import { createClient } from "@supabase/supabase-js";

const url = import.meta.env.VITE_SUPABASE_URL;
const key = import.meta.env.VITE_SUPABASE_ANON_KEY;

export const configured = Boolean(url && key);
export const client = configured ? createClient(url, key) : null;
