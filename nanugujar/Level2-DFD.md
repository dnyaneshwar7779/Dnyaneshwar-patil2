# Detailed Level-2 DFD (LuxeStays)

```mermaid
flowchart LR
  %% External Entities
  U[User]
  A[Admin<br/>SuperAdmin or Manager]

  %% Data Stores
  D1[(D1 User DB)]
  D2[(D2 Admin DB)]
  D3[(D3 Hotel DB)]
  D4[(D4 Room DB)]
  D5[(D5 Booking DB)]
  D6[(D6 CarRental DB)]
  D7[(D7 Attraction DB)]
  D8[(D8 Auth Tokens<br/>JWT and Local Storage)]

  %% Process Group: Authentication and Profile
  subgraph P1[1.0 Authentication and Profile]
    P11[1.1 User Register and Login]
    P12[1.2 User Profile Read and Update]
    P13[1.3 Admin Register and Login]
    P14[1.4 Admin Profile Read]
  end

  %% Process Group: Discovery
  subgraph P2[2.0 Discovery and Catalog]
    P21[2.1 Search Hotels by Location]
    P22[2.2 View Hotel Details with Available Rooms]
    P23[2.3 Browse Attractions by Location]
  end

  %% Process Group: Booking Lifecycle
  subgraph P3[3.0 Booking Lifecycle]
    P31[3.1 Create Booking and Mark Payment Completed]
    P32[3.2 View My Bookings]
    P33[3.3 Request Cancellation]
    P34[3.4 Approve Cancellation and Refund]
    P35[3.5 View All Bookings for Admin Dashboard]
  end

  %% Process Group: Car Rental
  subgraph P4[4.0 Car Rental]
    P41[4.1 Create Car Rental Linked to Booking]
    P42[4.2 View All Car Rentals for Admin]
  end

  %% Process Group: Admin Management
  subgraph P5[5.0 Admin Operations]
    P51[5.1 Create Hotel]
    P52[5.2 Update Hotel]
    P53[5.3 Create Room]
    P54[5.4 Update Room or Availability]
    P55[5.5 Create Attraction]
    P56[5.6 Delete Attraction]
  end

  %% User/Auth flows
  U -->|register or login data| P11
  P11 -->|create or validate user| D1
  P11 -->|issue token| D8
  U -->|token plus profile request| P12
  P12 -->|read update user| D1
  P12 -->|refresh token on update| D8

  A -->|register or login data| P13
  P13 -->|create or validate admin| D2
  P13 -->|issue admin token| D8
  A -->|token plus profile request| P14
  P14 -->|read admin| D2

  %% Discovery flows
  U -->|location filter| P21
  P21 -->|read hotels| D3
  D3 --> P21

  U -->|hotel id| P22
  P22 -->|read hotel| D3
  P22 -->|read available rooms| D4
  D3 --> P22
  D4 --> P22

  U -->|location filter| P23
  P23 -->|read attractions| D7
  D7 --> P23

  %% Booking flows
  U -->|booking details and token| P31
  P31 -->|validate room availability| D4
  P31 -->|create booking status CONFIRMED| D5
  P31 -->|decrement room count set unavailable if zero| D4

  U -->|my bookings request| P32
  P32 -->|read user bookings| D5
  P32 -->|read hotel summary| D3
  P32 -->|read room type| D4
  P32 -->|read linked car rental| D6

  U -->|cancel request| P33
  P33 -->|update booking status CANCEL_REQUEST| D5

  A -->|approve cancellation| P34
  P34 -->|read pending booking| D5
  P34 -->|set booking CANCELLED and payment REFUNDED| D5
  P34 -->|restore room count and availability| D4

  A -->|dashboard bookings list| P35
  P35 -->|read bookings scoped by admin role| D5
  P35 -->|read user identity| D1
  P35 -->|read hotel name| D3

  %% Car rental flows
  U -->|car rental details with booking id| P41
  P41 -->|verify booking ownership| D5
  P41 -->|create car rental| D6

  A -->|car rental management view| P42
  P42 -->|read car rentals| D6
  P42 -->|read linked booking| D5

  %% Admin management flows
  A -->|hotel create data| P51
  P51 -->|insert hotel with manager id| D3

  A -->|hotel update data| P52
  P52 -->|read and update authorized hotel| D3
  P52 -->|role check superadmin or hotel manager| D2

  A -->|room create data| P53
  P53 -->|verify hotel and admin authorization| D3
  P53 -->|insert room| D4

  A -->|room update data| P54
  P54 -->|read room and related hotel| D4
  P54 -->|authorization check against admin role manager| D2
  P54 -->|update price count availability| D4

  A -->|attraction create data| P55
  P55 -->|superadmin check| D2
  P55 -->|insert attraction| D7

  A -->|attraction delete request| P56
  P56 -->|superadmin check| D2
  P56 -->|delete attraction| D7
```
