-- Users table
CREATE TABLE users (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  phone VARCHAR(20) UNIQUE NOT NULL,
  name VARCHAR(100),
  blood_type VARCHAR(5),
  city VARCHAR(100) NOT NULL,
  area VARCHAR(100) NOT NULL,
  role VARCHAR(20) DEFAULT 'donor',
  is_verified BOOLEAN DEFAULT FALSE,
  photo_url TEXT,
  expo_push_token TEXT,
  last_donation_date DATE,
  next_eligible_date DATE,
  lives_saved_count INTEGER DEFAULT 0,
  donation_streak INTEGER DEFAULT 0,
  is_available BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Blood requests table
CREATE TABLE blood_requests (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES users(id) ON DELETE CASCADE,
  blood_type_needed VARCHAR(5) NOT NULL,
  city VARCHAR(100) NOT NULL,
  area VARCHAR(100) NOT NULL,
  urgency VARCHAR(20) NOT NULL,
  time_window VARCHAR(100) NOT NULL,
  status VARCHAR(20) DEFAULT 'open',
  hospital_name VARCHAR(200),
  contact_preference VARCHAR(20) DEFAULT 'both',
  completed_at TIMESTAMP WITH TIME ZONE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Pledges table
CREATE TABLE pledges (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  request_id UUID REFERENCES blood_requests(id) ON DELETE CASCADE,
  donor_id UUID REFERENCES users(id) ON DELETE CASCADE,
  status VARCHAR(20) DEFAULT 'pledged',
  pledged_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  selected_at TIMESTAMP WITH TIME ZONE,
  completed_at TIMESTAMP WITH TIME ZONE,
  requester_confirmed BOOLEAN DEFAULT FALSE,
  donor_confirmed BOOLEAN DEFAULT FALSE
);

-- Chats table
CREATE TABLE chats (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  request_id UUID REFERENCES blood_requests(id) ON DELETE CASCADE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Messages table
CREATE TABLE messages (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  chat_id UUID REFERENCES chats(id) ON DELETE CASCADE,
  sender_id UUID REFERENCES users(id) ON DELETE CASCADE,
  content TEXT NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Row Level Security (RLS)
ALTER TABLE users ENABLE ROW LEVEL SECURITY;
ALTER TABLE blood_requests ENABLE ROW LEVEL SECURITY;
ALTER TABLE pledges ENABLE ROW LEVEL SECURITY;
ALTER TABLE chats ENABLE ROW LEVEL SECURITY;
ALTER TABLE messages ENABLE ROW LEVEL SECURITY;

-- Policy: Users can read their own data
CREATE POLICY "Users can read own profile" ON users FOR SELECT USING (auth.uid() = id);
CREATE POLICY "Users can update own profile" ON users FOR UPDATE USING (auth.uid() = id);

-- Policy: Public read for blood requests
CREATE POLICY "Blood requests are public" ON blood_requests FOR SELECT USING (true);
CREATE POLICY "Authenticated users can create requests" ON blood_requests FOR INSERT WITH CHECK (auth.role() = 'authenticated');
CREATE POLICY "Users can update own requests" ON blood_requests FOR UPDATE USING (auth.uid() = user_id);

-- Policy: Pledges
CREATE POLICY "Users can manage own pledges" ON pledges FOR ALL USING (auth.uid() = donor_id);
CREATE POLICY "Requesters can manage pledges for their requests" ON pledges FOR ALL USING (EXISTS (SELECT 1 FROM blood_requests WHERE blood_requests.id = pledges.request_id AND blood_requests.user_id = auth.uid()));