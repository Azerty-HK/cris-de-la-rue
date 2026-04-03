/*
  # Create contacts table for Cri de la rue

  1. New Tables
    - `contacts`
      - `id` (uuid, primary key) - Unique identifier for each contact
      - `name` (text) - Name of the person contacting
      - `phone` (text) - Phone number
      - `message` (text) - Message content
      - `created_at` (timestamptz) - Timestamp of when the contact was created
      
  2. Security
    - Enable RLS on `contacts` table
    - Add policy for public insert (anyone can submit a contact form)
    - Add policy for authenticated users to read all contacts
*/

CREATE TABLE IF NOT EXISTS contacts (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  phone text NOT NULL,
  message text NOT NULL,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE contacts ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can submit contact form"
  ON contacts
  FOR INSERT
  TO anon
  WITH CHECK (true);

CREATE POLICY "Authenticated users can view contacts"
  ON contacts
  FOR SELECT
  TO authenticated
  USING (true);