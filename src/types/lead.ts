export type LeadStatus =
    | 'new'
    | 'contacted'
    | 'qualified'
    | 'viewing_scheduled'
    | 'viewing_completed'
    | 'offer_made'
    | 'closed_won'
    | 'closed_lost'
    | 'nurturing'

export type LeadSource =
    | 'website_form'
    | 'phone'
    | 'email'
    | 'facebook'
    | 'line'
    | 'walk_in'
    | 'referral'
    | 'other'

export type LeadPriority = 'low' | 'medium' | 'high' | 'urgent'

export interface Lead {
    id: string
    name: string
    email: string
    phone: string
    message?: string

    // Lead Source
    property_id?: string
    source: LeadSource

    // Qualification
    status: LeadStatus
    priority: LeadPriority

    // Assignment
    assigned_to?: string
    assigned_at?: string

    // Tracking
    is_read: boolean
    read_at?: string
    responded_at?: string

    // Metadata
    user_agent?: string
    ip_address?: string
    utm_source?: string
    utm_medium?: string
    utm_campaign?: string

    // Timestamps
    created_at: string
    updated_at: string

    // Relations
    property?: {
        id: string
        title: string
        slug: string
    }
    assigned_agent?: {
        id: string
        full_name: string
        email: string
    }
    activities?: LeadActivity[]
}

export type ActivityType =
    | 'note'
    | 'call'
    | 'email'
    | 'sms'
    | 'meeting'
    | 'viewing'
    | 'status_change'
    | 'assignment_change'

export interface LeadActivity {
    id: string
    lead_id: string
    activity_type: ActivityType
    title?: string
    description?: string
    performed_by?: string
    scheduled_at?: string
    completed_at?: string
    metadata?: Record<string, any>
    created_at: string

    // Relations
    performer?: {
        id: string
        full_name: string
    }
}

export interface CreateLeadInput {
    name: string
    email: string
    phone: string
    message?: string
    property_id?: string
    source?: LeadSource
    utm_source?: string
    utm_medium?: string
    utm_campaign?: string
}

export interface UpdateLeadInput {
    status?: LeadStatus
    priority?: LeadPriority
    assigned_to?: string
    is_read?: boolean
}

export interface AddLeadActivityInput {
    lead_id: string
    activity_type: ActivityType
    title?: string
    description?: string
    scheduled_at?: string
    completed_at?: string
}
