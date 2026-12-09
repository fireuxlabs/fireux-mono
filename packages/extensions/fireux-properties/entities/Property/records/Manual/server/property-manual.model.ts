// packages/extensions/fireux-properties/entities/Property/records/Manual/server/property-manual.model.ts
import type { Timestamp } from 'firebase-admin/firestore'

export type PropertyManual = {
  welcome: {
    welcome_note: string
    manager: string
    phone: string
    email: string
    address: string
    wifi_network: string
    wifi_password: string
  }
  check_in: {
    check_in_time: string
    arrival_steps: string
    key_safe: string
    key_safe_location: string
    key_safe_code: string
    key_safe_warning: string
  }
  checkout: {
    checkout_time: string
    dishes: string
    key_return: string
    tidy_state: string
    final_checks: string
    charges: string
  }
  emergency: {
    police: string
    fire: string
    ambulance: string
    helicopter_rescue: string
    hospital: string
    first_aid: string
    walk_in_clinic: string
    hani_emergency: string
    fire_equipment: string
  }
  house_rules: {
    quiet_hours: string
    smoking: string
    windows_doors: string
    bathrooms: string
    beds_sofa: string
    damage_notes: string
  }
  apartment_guide: {
    heating: string
    dishwasher: string
    chargers: string
    games_books: string
    iron_board: string
    tv: string
    tap_water: string
  }
  rubbish_recycling: {
    rubbish_bags: string
    main_bin: string
    recycling: string
    not_allowed: string
  }
  parking: {
    parking_location: string
    visitor_parking: string
    avoid: string
  }
  local_guide: {
    shops: string
    post_office: string
    transport: string
    taxis: string
    bike_rentals: string
    walking_west: string
    walking_ost: string
    recommendations: string
  }
  updates: {
    current_notice: string
    starts: string
    expires: string
  }
  created_at?: Timestamp
  updated_at?: Timestamp
  created_by?: string
  updated_by?: string
}
