const { Op } = require('sequelize')
const { BusSchedule, Bus, BusOperator, Route, ScheduleSeat, Seat, BoardingPoint, DroppingPoint } = require('../models')
const { holdSeats } = require('./bookingController')

async function search(req, res, next) {
  try {
    const { from, to, date, busType, seatType, minPrice, maxPrice, sort } = req.query
    if (!from || !to || !date) {
      return res.status(400).json({ error: 'from, to and date are all required' })
    }

    const where = { journeyDate: date, status: 'scheduled' }
    if (minPrice || maxPrice) {
      where.pricePerSeat = {}
      if (minPrice) where.pricePerSeat[Op.gte] = Number(minPrice)
      if (maxPrice) where.pricePerSeat[Op.lte] = Number(maxPrice)
    }

    const busWhere = {}
    if (busType) busWhere.busType = busType
    if (seatType) busWhere.seatCategory = seatType

    const order = sort === 'earliest' ? [['departureTime', 'ASC']] : [['pricePerSeat', 'ASC']]

    const schedules = await BusSchedule.findAll({
      where,
      order,
      include: [
        { model: Bus, where: busWhere, include: [BusOperator] },
        { model: Route, where: { sourceCity: from, destinationCity: to } },
      ],
    })

    const results = await Promise.all(
      schedules.map(async (s) => {
        const availableSeats = await ScheduleSeat.count({ where: { scheduleId: s.id, status: 'available' } })
        return {
          scheduleId: s.id,
          operator: s.Bus.BusOperator.name,
          busNumber: s.Bus.busNumber,
          busType: s.Bus.busType,
          seatCategory: s.Bus.seatCategory,
          amenities: s.Bus.amenities,
          departureTime: s.departureTime,
          arrivalTime: s.arrivalTime,
          pricePerSeat: s.pricePerSeat,
          availableSeats,
          totalSeats: s.Bus.totalSeats,
        }
      })
    )

    res.json({ count: results.length, results })
  } catch (err) {
    next(err)
  }
}

async function detail(req, res, next) {
  try {
    const schedule = await BusSchedule.findByPk(req.params.id, {
      include: [{ model: Bus, include: [BusOperator] }, Route],
    })
    if (!schedule) return res.status(404).json({ error: 'Schedule not found' })

    const seats = await ScheduleSeat.findAll({
      where: { scheduleId: schedule.id },
      include: [Seat],
    })
    seats.sort((a, b) => a.Seat.positionRow - b.Seat.positionRow || a.Seat.positionCol - b.Seat.positionCol)

    const boardingPoints = await BoardingPoint.findAll({ where: { routeId: schedule.routeId } })
    const droppingPoints = await DroppingPoint.findAll({ where: { routeId: schedule.routeId } })

    res.json({
      scheduleId: schedule.id,
      operator: schedule.Bus.BusOperator.name,
      busNumber: schedule.Bus.busNumber,
      busType: schedule.Bus.busType,
      seatCategory: schedule.Bus.seatCategory,
      layoutCode: schedule.Bus.layoutCode,
      amenities: schedule.Bus.amenities,
      pricePerSeat: schedule.pricePerSeat,
      seats: seats.map((ss) => ({
        scheduleSeatId: ss.id,
        seatNumber: ss.Seat.seatNumber,
        deck: ss.Seat.deck,
        row: ss.Seat.positionRow,
        col: ss.Seat.positionCol,
        status: ss.status,
      })),
      boardingPoints,
      droppingPoints,
    })
  } catch (err) {
    next(err)
  }
}

module.exports = { search, detail, holdSeats }
